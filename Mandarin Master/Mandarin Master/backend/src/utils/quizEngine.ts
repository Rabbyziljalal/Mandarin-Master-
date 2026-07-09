import Quiz, { IQuiz, IQuizQuestion } from '../models/enhancedQuiz.model';
import QuizAttempt, { IQuizAttempt, IQuizAnswer } from '../models/quizAttempt.model';
import gamificationService from './gamification';
import mongoose from 'mongoose';

/**
 * Quiz Engine Service
 * Handles quiz generation, grading, and analysis
 */

export interface QuizSubmission {
  quizId: string;
  answers: Array<{
    questionIndex: number;
    answer: string | number;
    timeSpent: number; // seconds
  }>;
  startedAt: Date;
}

export interface QuizResult extends IQuizAttempt {
  feedback: string;
  suggestedReviews: string[];
}

class QuizEngineService {
  /**
   * Get quiz with shuffled questions/options if configured
   */
  async getQuiz(quizId: string, shuffle: boolean = false): Promise<IQuiz> {
    const quiz = await Quiz.findById(quizId);
    
    if (!quiz) {
      throw new Error('Quiz not found');
    }

    if (!quiz.isActive) {
      throw new Error('Quiz is not active');
    }

    let questions = [...quiz.questions];

    // Shuffle questions if configured
    if (shuffle && quiz.randomizeQuestions) {
      questions = this.shuffleArray(questions);
    }

    // Shuffle options if configured
    if (shuffle && quiz.randomizeOptions) {
      questions = questions.map(q => {
        if (q.options && q.options.length > 0) {
          const correctAnswer = q.options[q.correctAnswer as number];
          const shuffledOptions = this.shuffleArray([...q.options]);
          const newCorrectIndex = shuffledOptions.indexOf(correctAnswer);
          
          return {
            ...q,
            options: shuffledOptions,
            correctAnswer: newCorrectIndex
          };
        }
        return q;
      });
    }

    // Create modified quiz object (don't save to DB)
    const quizObj = quiz.toObject();
    quizObj.questions = questions;

    return quizObj as IQuiz;
  }

  /**
   * Submit and grade quiz
   */
  async submitQuiz(
    userId: string,
    submission: QuizSubmission
  ): Promise<QuizResult> {
    const quiz = await Quiz.findById(submission.quizId);
    
    if (!quiz) {
      throw new Error('Quiz not found');
    }

    const userIdObj = new mongoose.Types.ObjectId(userId);
    const quizIdObj = new mongoose.Types.ObjectId(submission.quizId);

    // Grade answers
    const gradedAnswers: IQuizAnswer[] = [];
    let totalPointsEarned = 0;
    let totalTimeSpent = 0;
    const weakAreas: Set<string> = new Set();
    const strongAreas: Set<string> = new Set();

    for (const answer of submission.answers) {
      const question = quiz.questions[answer.questionIndex];
      
      if (!question) continue;

      const isCorrect = this.checkAnswer(
        question,
        answer.answer
      );

      const pointsEarned = isCorrect ? question.points : 0;
      totalPointsEarned += pointsEarned;
      totalTimeSpent += answer.timeSpent;

      gradedAnswers.push({
        questionIndex: answer.questionIndex,
        userAnswer: answer.answer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        pointsEarned,
        timeSpent: answer.timeSpent
      });

      // Track weak/strong areas
      if (!isCorrect) {
        if (question.grammarPoint) weakAreas.add(question.grammarPoint);
        if (question.word) weakAreas.add(`vocab:${question.word}`);
      } else {
        if (question.grammarPoint) strongAreas.add(question.grammarPoint);
      }
    }

    const totalScore = (totalPointsEarned / quiz.totalPoints) * 100;
    const passed = totalScore >= quiz.passingScore;
    const completionRate = (submission.answers.length / quiz.questions.length) * 100;
    const accuracy = gradedAnswers.filter(a => a.isCorrect).length / gradedAnswers.length * 100;

    // Create quiz attempt
    const attempt = await QuizAttempt.create({
      userId: userIdObj,
      quizId: quizIdObj,
      answers: gradedAnswers,
      totalScore: Math.round(totalScore * 100) / 100,
      pointsEarned: totalPointsEarned,
      totalPoints: quiz.totalPoints,
      passed,
      timeSpent: totalTimeSpent,
      completionRate: Math.round(completionRate * 100) / 100,
      accuracy: Math.round(accuracy * 100) / 100,
      weakAreas: Array.from(weakAreas),
      strongAreas: Array.from(strongAreas),
      startedAt: submission.startedAt,
      completedAt: new Date(),
      status: 'completed'
    });

    // Update quiz statistics
    await this.updateQuizStats(submission.quizId, totalScore);

    // Award XP
    const xpAmount = gamificationService.getXPForActivity('quiz', totalScore);
    await gamificationService.awardXP(userId, xpAmount, 'quiz');

    // Update streak
    await gamificationService.updateStreak(userId, 'quiz');

    // Generate feedback and suggestions
    const feedback = this.generateFeedback(totalScore, passed, accuracy);
    const suggestedReviews = this.generateSuggestions(Array.from(weakAreas));

    return {
      ...attempt.toObject(),
      feedback,
      suggestedReviews
    } as QuizResult;
  }

  /**
   * Check if an answer is correct
   */
  private checkAnswer(
    question: IQuizQuestion,
    userAnswer: string | number
  ): boolean {
    switch (question.questionType) {
      case 'multiple_choice':
      case 'listen_select':
        return userAnswer === question.correctAnswer;
      
      case 'fill_blank':
      case 'typing':
        // Normalize strings for comparison
        const normalizedUser = String(userAnswer).trim().toLowerCase();
        const normalizedCorrect = String(question.correctAnswer).trim().toLowerCase();
        return normalizedUser === normalizedCorrect;
      
      case 'pronunciation':
        // For pronunciation, score is handled separately by speech service
        // Here we just check if they attempted it
        return userAnswer !== null && userAnswer !== undefined;
      
      default:
        return false;
    }
  }

  /**
   * Update quiz statistics
   */
  private async updateQuizStats(quizId: string, score: number): Promise<void> {
    const quiz = await Quiz.findById(quizId);
    if (!quiz) return;

    const oldAvg = quiz.averageScore || 0;
    const count = quiz.attemptCount || 0;
    
    // Calculate new average
    const newAvg = ((oldAvg * count) + score) / (count + 1);
    
    quiz.averageScore = Math.round(newAvg * 100) / 100;
    quiz.attemptCount = count + 1;
    
    await quiz.save();
  }

  /**
   * Generate feedback based on performance
   */
  private generateFeedback(score: number, passed: boolean, accuracy: number): string {
    if (score >= 95) {
      return 'Excellent work! You have mastered this material. 🌟';
    } else if (score >= 85) {
      return 'Great job! You have a solid understanding of the material. 👏';
    } else if (score >= 75) {
      return 'Good effort! You passed, but there\'s room for improvement. 📚';
    } else if (score >= 60) {
      return 'You\'re getting there! Review the material and try again. 💪';
    } else {
      return 'Don\'t give up! Review the weak areas and practice more. 🎯';
    }
  }

  /**
   * Generate study suggestions based on weak areas
   */
  private generateSuggestions(weakAreas: string[]): string[] {
    const suggestions: string[] = [];

    for (const area of weakAreas) {
      if (area.startsWith('vocab:')) {
        const word = area.replace('vocab:', '');
        suggestions.push(`Review vocabulary: ${word}`);
      } else {
        suggestions.push(`Study grammar point: ${area}`);
      }
    }

    if (suggestions.length === 0) {
      suggestions.push('Keep practicing to maintain your skills!');
    }

    return suggestions.slice(0, 5); // Limit to top 5
  }

  /**
   * Get user's quiz history
   */
  async getUserQuizHistory(
    userId: string,
    options: {
      limit?: number;
      hskLevel?: number;
      quizType?: string;
    } = {}
  ): Promise<IQuizAttempt[]> {
    const { limit = 20 } = options;
    
    const query: any = {
      userId: new mongoose.Types.ObjectId(userId),
      status: 'completed'
    };

    const attempts = await QuizAttempt.find(query)
      .populate('quizId')
      .sort({ completedAt: -1 })
      .limit(limit);

    return attempts;
  }

  /**
   * Get quiz statistics for a user
   */
  async getUserQuizStats(userId: string): Promise<{
    totalQuizzes: number;
    totalPassed: number;
    averageScore: number;
    averageAccuracy: number;
    totalTimeSpent: number; // minutes
    strongestAreas: string[];
    weakestAreas: string[];
  }> {
    const attempts = await QuizAttempt.find({
      userId: new mongoose.Types.ObjectId(userId),
      status: 'completed'
    });

    if (attempts.length === 0) {
      return {
        totalQuizzes: 0,
        totalPassed: 0,
        averageScore: 0,
        averageAccuracy: 0,
        totalTimeSpent: 0,
        strongestAreas: [],
        weakestAreas: []
      };
    }

    const totalPassed = attempts.filter(a => a.passed).length;
    const avgScore = attempts.reduce((sum, a) => sum + a.totalScore, 0) / attempts.length;
    const avgAccuracy = attempts.reduce((sum, a) => sum + a.accuracy, 0) / attempts.length;
    const totalTime = attempts.reduce((sum, a) => sum + a.timeSpent, 0) / 60; // Convert to minutes

    // Aggregate weak and strong areas
    const weakAreasCount: Record<string, number> = {};
    const strongAreasCount: Record<string, number> = {};

    attempts.forEach(attempt => {
      attempt.weakAreas.forEach(area => {
        weakAreasCount[area] = (weakAreasCount[area] || 0) + 1;
      });
      attempt.strongAreas.forEach(area => {
        strongAreasCount[area] = (strongAreasCount[area] || 0) + 1;
      });
    });

    const weakest = Object.entries(weakAreasCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([area]) => area);

    const strongest = Object.entries(strongAreasCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([area]) => area);

    return {
      totalQuizzes: attempts.length,
      totalPassed,
      averageScore: Math.round(avgScore * 100) / 100,
      averageAccuracy: Math.round(avgAccuracy * 100) / 100,
      totalTimeSpent: Math.round(totalTime * 100) / 100,
      strongestAreas: strongest,
      weakestAreas: weakest
    };
  }

  /**
   * Shuffle array (Fisher-Yates algorithm)
   */
  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  /**
   * Create quiz from lesson content (helper for content creators)
   */
  async createQuizFromLesson(
    lessonId: string,
    title: string,
    hskLevel: number,
    questions: Omit<IQuizQuestion, 'points'>[]
  ): Promise<IQuiz> {
    const questionsWithPoints = questions.map(q => ({
      ...q,
      points: this.calculateQuestionPoints(q.questionType, q.difficulty)
    }));

    const totalPoints = questionsWithPoints.reduce((sum, q) => sum + q.points, 0);

    const quiz = await Quiz.create({
      title,
      hskLevel,
      lessonId: new mongoose.Types.ObjectId(lessonId),
      questions: questionsWithPoints,
      totalPoints,
      quizType: 'lesson'
    });

    return quiz;
  }

  /**
   * Calculate points for a question based on type and difficulty
   */
  private calculateQuestionPoints(
    type: IQuizQuestion['questionType'],
    difficulty: IQuizQuestion['difficulty']
  ): number {
    const basePoints: Record<IQuizQuestion['questionType'], number> = {
      multiple_choice: 10,
      fill_blank: 15,
      listen_select: 12,
      typing: 20,
      pronunciation: 25
    };

    const difficultyMultiplier: Record<IQuizQuestion['difficulty'], number> = {
      easy: 0.8,
      medium: 1.0,
      hard: 1.3
    };

    return Math.round(basePoints[type] * difficultyMultiplier[difficulty]);
  }
}

export default new QuizEngineService();
