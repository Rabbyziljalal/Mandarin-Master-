import VocabularyCard from '../models/vocabularyCard.model';
import QuizAttempt from '../models/quizAttempt.model';
import Progress from '../models/progress.model';
import Lesson from '../models/lesson.model';
import srsService from './srs';
import { deepseekClient } from './deepseek';
import mongoose from 'mongoose';

/**
 * Adaptive Learning Engine
 * Analyzes user performance and provides personalized recommendations
 */

export interface LearningProfile {
  overallStrength: number; // 0-100
  retentionRate: number; // 0-100
  studyFrequency: 'daily' | 'frequent' | 'occasional' | 'rare';
  preferredDifficulty: 'easy' | 'medium' | 'hard';
  strongTopics: string[];
  weakTopics: string[];
  recommendedHSKLevel: number;
  suggestedDailyGoal: number; // minutes
}

export interface PersonalizedRecommendation {
  type: 'lesson' | 'review' | 'quiz' | 'practice' | 'rest';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  reason: string;
  estimatedTime: number; // minutes
  resourceId?: string;
  hskLevel?: number;
}

class AdaptiveLearningService {
  /**
   * Generate learning profile for user
   */
  async generateLearningProfile(userId: string): Promise<LearningProfile> {
    const userIdObj = new mongoose.Types.ObjectId(userId);

    // Gather user data
    const [
      progress,
      srsStats,
      quizStats,
      recentActivity
    ] = await Promise.all([
      Progress.findOne({ userId: userIdObj }),
      srsService.getReviewStats(userId),
      this.getQuizPerformance(userId),
      this.getRecentActivityPattern(userId)
    ]);

    // Calculate overall strength (0-100)
    const overallStrength = this.calculateOverallStrength({
      retentionRate: srsStats.retentionRate,
      quizAverage: quizStats.averageScore,
      progressLevel: progress?.hskLevel || 1
    });

    // Determine study frequency
    const studyFrequency = this.determineStudyFrequency(recentActivity);

    // Determine preferred difficulty
    const preferredDifficulty = this.determinePreferredDifficulty({
      retentionRate: srsStats.retentionRate,
      quizAccuracy: quizStats.averageAccuracy
    });

    // Recommend HSK level
    const recommendedHSKLevel = this.recommendHSKLevel(
      overallStrength,
      progress?.hskLevel || 1,
      srsStats.retentionRate
    );

    // Calculate suggested daily goal (minutes)
    const suggestedDailyGoal = this.calculateDailyGoal(
      studyFrequency,
      overallStrength
    );

    return {
      overallStrength: Math.round(overallStrength),
      retentionRate: Math.round(srsStats.retentionRate),
      studyFrequency,
      preferredDifficulty,
      strongTopics: quizStats.strongestAreas,
      weakTopics: quizStats.weakestAreas,
      recommendedHSKLevel,
      suggestedDailyGoal
    };
  }

  /**
   * Get personalized recommendations
   */
  async getRecommendations(
    userId: string,
    limit: number = 5
  ): Promise<PersonalizedRecommendation[]> {
    const profile = await this.generateLearningProfile(userId);
    const recommendations: PersonalizedRecommendation[] = [];

    // Check for overdue reviews (highest priority)
    const reviewQueue = await srsService.getReviewQueue(userId, { limit: 50 });
    if (reviewQueue.dueNow.length > 0) {
      recommendations.push({
        type: 'review',
        priority: 'high',
        title: `Review ${reviewQueue.dueNow.length} Vocabulary Cards`,
        description: 'These cards are overdue for review',
        reason: 'Spaced repetition review helps retention',
        estimatedTime: Math.ceil(reviewQueue.dueNow.length * 0.5)
      });
    }

    // Check for weak words needing practice
    const weakWords = await srsService.getWeakWords(userId, { limit: 20 });
    if (weakWords.length > 0) {
      recommendations.push({
        type: 'practice',
        priority: 'high',
        title: 'Practice Weak Vocabulary',
        description: `Focus on ${weakWords.length} challenging words`,
        reason: 'Your retention rate for these words is below 60%',
        estimatedTime: Math.ceil(weakWords.length * 0.75)
      });
    }

    // Recommend new lesson if performing well
    if (profile.retentionRate >= 75 && reviewQueue.dueNow.length < 10) {
      const nextLesson = await this.getNextRecommendedLesson(
        userId,
        profile.recommendedHSKLevel
      );
      
      if (nextLesson) {
        recommendations.push({
          type: 'lesson',
          priority: 'medium',
          title: `New Lesson: ${nextLesson.title}`,
          description: nextLesson.description || 'Continue your learning journey',
          reason: 'You\'re ready for new material',
          estimatedTime: 15,
          resourceId: nextLesson._id.toString(),
          hskLevel: nextLesson.hskLevel
        });
      }
    }

    // Recommend quiz if it's been a while
    const shouldQuiz = await this.shouldTakeQuiz(userId);
    if (shouldQuiz) {
      recommendations.push({
        type: 'quiz',
        priority: 'medium',
        title: 'Test Your Knowledge',
        description: 'Take a quiz to assess your progress',
        reason: 'Regular testing improves long-term retention',
        estimatedTime: 10
      });
    }

    // Recommend rest if studying too much
    if (profile.studyFrequency === 'daily' && profile.overallStrength > 80) {
      const recentTime = await this.getTotalStudyTimeToday(userId);
      if (recentTime > 90) { // More than 90 minutes today
        recommendations.push({
          type: 'rest',
          priority: 'low',
          title: 'Take a Break',
          description: 'You\'ve studied a lot today!',
          reason: 'Rest helps consolidate learning',
          estimatedTime: 0
        });
      }
    }

    // Sort by priority and return
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return recommendations
      .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
      .slice(0, limit);
  }

  /**
   * Get AI-powered personalized study plan
   */
  async generateAIStudyPlan(
    userId: string,
    timeAvailable: number // minutes
  ): Promise<{
    plan: PersonalizedRecommendation[];
    aiInsights: string;
    totalTime: number;
  }> {
    const profile = await this.generateLearningProfile(userId);
    const recommendations = await this.getRecommendations(userId, 10);

    // Filter recommendations that fit in time available
    const plan: PersonalizedRecommendation[] = [];
    let totalTime = 0;

    for (const rec of recommendations) {
      if (totalTime + rec.estimatedTime <= timeAvailable) {
        plan.push(rec);
        totalTime += rec.estimatedTime;
      }
    }

    // Get AI insights
    const aiInsights = await this.getAIInsights(userId, profile, plan);

    return {
      plan,
      aiInsights,
      totalTime
    };
  }

  /**
   * Private helper methods
   */

  private async getQuizPerformance(userId: string): Promise<{
    averageScore: number;
    averageAccuracy: number;
    strongestAreas: string[];
    weakestAreas: string[];
  }> {
    const attempts = await QuizAttempt.find({
      userId: new mongoose.Types.ObjectId(userId),
      status: 'completed'
    }).limit(20);

    if (attempts.length === 0) {
      return {
        averageScore: 0,
        averageAccuracy: 0,
        strongestAreas: [],
        weakestAreas: []
      };
    }

    const avgScore = attempts.reduce((sum, a) => sum + a.totalScore, 0) / attempts.length;
    const avgAccuracy = attempts.reduce((sum, a) => sum + a.accuracy, 0) / attempts.length;

    const weakCount: Record<string, number> = {};
    const strongCount: Record<string, number> = {};

    attempts.forEach(a => {
      a.weakAreas.forEach(w => weakCount[w] = (weakCount[w] || 0) + 1);
      a.strongAreas.forEach(s => strongCount[s] = (strongCount[s] || 0) + 1);
    });

    return {
      averageScore: avgScore,
      averageAccuracy: avgAccuracy,
      strongestAreas: Object.keys(strongCount).slice(0, 5),
      weakestAreas: Object.keys(weakCount).slice(0, 5)
    };
  }

  private async getRecentActivityPattern(userId: string): Promise<{
    daysActive: number;
    totalSessions: number;
    avgSessionDuration: number;
  }> {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const progress = await Progress.findOne({
      userId: new mongoose.Types.ObjectId(userId)
    });

    // Simplified - in production, track this in separate session collection
    return {
      daysActive: Math.min((progress?.lessonsCompleted?.length || 0), 30),
      totalSessions: progress?.lessonsCompleted?.length || 0,
      avgSessionDuration: 15 // Default estimate
    };
  }

  private calculateOverallStrength(data: {
    retentionRate: number;
    quizAverage: number;
    progressLevel: number;
  }): number {
    // Weighted average
    const weights = { retention: 0.4, quiz: 0.4, progress: 0.2 };
    
    return (
      data.retentionRate * weights.retention +
      data.quizAverage * weights.quiz +
      (data.progressLevel / 6 * 100) * weights.progress
    );
  }

  private determineStudyFrequency(activity: {
    daysActive: number;
    totalSessions: number;
  }): LearningProfile['studyFrequency'] {
    if (activity.daysActive >= 25) return 'daily';
    if (activity.daysActive >= 15) return 'frequent';
    if (activity.daysActive >= 5) return 'occasional';
    return 'rare';
  }

  private determinePreferredDifficulty(data: {
    retentionRate: number;
    quizAccuracy: number;
  }): LearningProfile['preferredDifficulty'] {
    const avg = (data.retentionRate + data.quizAccuracy) / 2;
    if (avg >= 85) return 'hard';
    if (avg >= 65) return 'medium';
    return 'easy';
  }

  private recommendHSKLevel(
    strength: number,
    currentLevel: number,
    retentionRate: number
  ): number {
    if (strength >= 85 && retentionRate >= 80 && currentLevel < 6) {
      return currentLevel + 1; // Ready to advance
    }
    if (strength < 60 && currentLevel > 1) {
      return currentLevel - 1; // Should review previous level
    }
    return currentLevel; // Stay at current level
  }

  private calculateDailyGoal(
    frequency: LearningProfile['studyFrequency'],
    strength: number
  ): number {
    const baseGoals = {
      daily: 30,
      frequent: 20,
      occasional: 15,
      rare: 10
    };

    let goal = baseGoals[frequency];

    // Adjust based on strength
    if (strength < 50) {
      goal += 10; // Need more practice
    }

    return goal;
  }

  private async getNextRecommendedLesson(
    userId: string,
    hskLevel: number
  ): Promise<any> {
    const progress = await Progress.findOne({
      userId: new mongoose.Types.ObjectId(userId)
    });

    const completedLessons = progress?.lessonsCompleted || [];
    
    const nextLesson = await Lesson.findOne({
      hskLevel,
      _id: { $nin: completedLessons }
    }).sort({ lessonNumber: 1 });

    return nextLesson;
  }

  private async shouldTakeQuiz(userId: string): Promise<boolean> {
    const lastQuiz = await QuizAttempt.findOne({
      userId: new mongoose.Types.ObjectId(userId),
      status: 'completed'
    }).sort({ completedAt: -1 });

    if (!lastQuiz) return true;

    const daysSinceQuiz = Math.floor(
      (Date.now() - lastQuiz.completedAt!.getTime()) / (1000 * 60 * 60 * 24)
    );

    return daysSinceQuiz >= 3; // Quiz every 3 days
  }

  private async getTotalStudyTimeToday(userId: string): Promise<number> {
    // Simplified - would track in session collection in production
    return 0;
  }

  private async getAIInsights(
    userId: string,
    profile: LearningProfile,
    plan: PersonalizedRecommendation[]
  ): Promise<string> {
    try {
      const prompt = `Based on this learning profile, provide brief personalized insights (2-3 sentences):
      
Strength: ${profile.overallStrength}/100
Retention: ${profile.retentionRate}%
Study frequency: ${profile.studyFrequency}
Weak topics: ${profile.weakTopics.join(', ') || 'None yet'}

Current study plan: ${plan.map(p => p.title).join(', ')}

Provide encouraging, actionable insights.`;

      const response = await deepseekClient.helpBot(userId, prompt);
      return response;
    } catch (error) {
      return 'Keep up the great work! Focus on your weak areas and maintain consistent practice.';
    }
  }
}

export default new AdaptiveLearningService();
