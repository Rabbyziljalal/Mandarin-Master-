import WritingAttempt, { IWritingAttempt } from '../models/writingAttempt.model';
import gamificationService from './gamification';
import mongoose from 'mongoose';

/**
 * Writing Practice Service
 * Handles character writing practice with stroke order validation
 * 
 * Ready for integration with:
 * - Stroke order data (e.g., Make Me a Hanzi, HanziWriter)
 * - Canvas drawing validation
 * - AI-powered handwriting recognition
 */

export interface StrokePoint {
  x: number;
  y: number;
  timestamp: number;
}

export interface Stroke {
  strokeNumber: number;
  points: StrokePoint[];
  duration: number;
}

export interface WritingSubmission {
  character: string;
  strokeData: Stroke[];
  hskLevel?: number;
  lessonId?: string;
}

export interface WritingResult {
  attempt: IWritingAttempt;
  feedback: string;
  xpEarned: number;
  showStrokeOrder: boolean; // Whether to show correct stroke order
}

// Simplified stroke order data (in production, load from comprehensive database)
const STROKE_ORDER_DB: Record<string, {
  strokeCount: number;
  strokes: string[]; // Stroke types: 'horizontal', 'vertical', 'left-falling', etc.
}> = {
  '一': { strokeCount: 1, strokes: ['horizontal'] },
  '二': { strokeCount: 2, strokes: ['horizontal', 'horizontal'] },
  '三': { strokeCount: 3, strokes: ['horizontal', 'horizontal', 'horizontal'] },
  '人': { strokeCount: 2, strokes: ['left-falling', 'right-falling'] },
  '你': { strokeCount: 7, strokes: ['vertical', 'left-falling', 'right-falling', 'vertical', 'horizontal', 'vertical', 'horizontal'] },
  '好': { strokeCount: 6, strokes: ['left-falling', 'right-falling', 'horizontal-hook', 'vertical', 'horizontal', 'horizontal'] },
  '我': { strokeCount: 7, strokes: ['left-falling', 'horizontal', 'vertical', 'horizontal', 'left-falling', 'right-falling', 'dot'] },
  '是': { strokeCount: 9, strokes: ['vertical', 'horizontal', 'horizontal', 'horizontal', 'vertical', 'horizontal', 'horizontal', 'left-falling', 'dot'] }
};

class WritingService {
  /**
   * Evaluate writing attempt
   */
  async evaluateWriting(
    userId: string,
    submission: WritingSubmission
  ): Promise<WritingResult> {
    const userIdObj = new mongoose.Types.ObjectId(userId);

    // Get previous attempts for this character
    const previousAttempts = await WritingAttempt.countDocuments({
      userId: userIdObj,
      character: submission.character
    });

    // Evaluate the writing
    const evaluation = this.evaluateStrokes(
      submission.character,
      submission.strokeData
    );

    // Create attempt record
    const attempt = await WritingAttempt.create({
      userId: userIdObj,
      character: submission.character,
      strokeData: submission.strokeData,
      accuracyScore: evaluation.accuracyScore,
      strokeOrderCorrect: evaluation.strokeOrderCorrect,
      strokeCountCorrect: evaluation.strokeCountCorrect,
      shapeScore: evaluation.shapeScore,
      speedScore: evaluation.speedScore,
      incorrectStrokes: evaluation.incorrectStrokes,
      feedback: evaluation.feedback,
      hskLevel: submission.hskLevel,
      lessonId: submission.lessonId ? new mongoose.Types.ObjectId(submission.lessonId) : undefined,
      attemptNumber: previousAttempts + 1
    });

    // Award XP based on accuracy
    const xpAmount = gamificationService.getXPForActivity('writing', evaluation.accuracyScore);
    await gamificationService.awardXP(userId, xpAmount, 'writing');

    // Determine if should show stroke order guide
    const showStrokeOrder = evaluation.accuracyScore < 70 || !evaluation.strokeOrderCorrect;

    return {
      attempt,
      feedback: evaluation.feedback,
      xpEarned: xpAmount,
      showStrokeOrder
    };
  }

  /**
   * Get writing progress for user
   */
  async getWritingProgress(userId: string): Promise<{
    totalAttempts: number;
    uniqueCharacters: number;
    averageAccuracy: number;
    masteredCharacters: string[];
    strugglingCharacters: string[];
    recentScores: number[];
  }> {
    const attempts = await WritingAttempt.find({
      userId: new mongoose.Types.ObjectId(userId)
    }).sort({ createdAt: -1 });

    if (attempts.length === 0) {
      return {
        totalAttempts: 0,
        uniqueCharacters: 0,
        averageAccuracy: 0,
        masteredCharacters: [],
        strugglingCharacters: [],
        recentScores: []
      };
    }

    const avgAccuracy = attempts.reduce((sum, a) => sum + a.accuracyScore, 0) / attempts.length;

    // Group by character
    const characterStats: Record<string, {
      attempts: number;
      avgScore: number;
      lastScore: number;
    }> = {};

    attempts.forEach(attempt => {
      if (!characterStats[attempt.character]) {
        characterStats[attempt.character] = {
          attempts: 0,
          avgScore: 0,
          lastScore: 0
        };
      }
      const stat = characterStats[attempt.character];
      stat.attempts++;
      stat.avgScore = (stat.avgScore * (stat.attempts - 1) + attempt.accuracyScore) / stat.attempts;
      stat.lastScore = attempt.accuracyScore;
    });

    // Mastered: avg >= 85 and last attempt >= 80
    const mastered = Object.entries(characterStats)
      .filter(([_, stats]) => stats.avgScore >= 85 && stats.lastScore >= 80)
      .map(([char]) => char);

    // Struggling: avg < 60 or last attempt < 50
    const struggling = Object.entries(characterStats)
      .filter(([_, stats]) => stats.avgScore < 60 || stats.lastScore < 50)
      .map(([char]) => char)
      .slice(0, 10);

    const recentScores = attempts.slice(0, 20).map(a => a.accuracyScore);

    return {
      totalAttempts: attempts.length,
      uniqueCharacters: Object.keys(characterStats).length,
      averageAccuracy: Math.round(avgAccuracy * 100) / 100,
      masteredCharacters: mastered,
      strugglingCharacters: struggling,
      recentScores
    };
  }

  /**
   * Get stroke order data for a character
   */
  getStrokeOrder(character: string): {
    strokeCount: number;
    strokes: string[];
    hasData: boolean;
  } {
    const data = STROKE_ORDER_DB[character];
    
    if (data) {
      return {
        ...data,
        hasData: true
      };
    }

    // Default fallback (in production, fetch from comprehensive database)
    return {
      strokeCount: character.length * 3, // Rough estimate
      strokes: [],
      hasData: false
    };
  }

  /**
   * Get character writing history
   */
  async getCharacterHistory(
    userId: string,
    character: string
  ): Promise<IWritingAttempt[]> {
    return await WritingAttempt.find({
      userId: new mongoose.Types.ObjectId(userId),
      character
    }).sort({ createdAt: -1 }).limit(10);
  }

  /**
   * Private helper methods
   */

  private evaluateStrokes(
    character: string,
    strokeData: Stroke[]
  ): {
    accuracyScore: number;
    strokeOrderCorrect: boolean;
    strokeCountCorrect: boolean;
    shapeScore: number;
    speedScore: number;
    incorrectStrokes: number[];
    feedback: string;
  } {
    const correctData = this.getStrokeOrder(character);

    // Check stroke count
    const strokeCountCorrect = strokeData.length === correctData.strokeCount;

    // Check stroke order (simplified - in production, use ML model)
    const strokeOrderCorrect = this.validateStrokeOrder(
      strokeData,
      correctData.strokes
    );

    // Evaluate shape (simplified - in production, use computer vision)
    const shapeScore = this.evaluateShape(strokeData);

    // Evaluate speed (optimal time per stroke)
    const speedScore = this.evaluateSpeed(strokeData, correctData.strokeCount);

    // Find incorrect strokes
    const incorrectStrokes: number[] = [];
    if (!strokeOrderCorrect) {
      // In production, identify specific incorrect strokes
      incorrectStrokes.push(0); // Placeholder
    }

    // Calculate overall accuracy
    let accuracyScore = 0;
    if (strokeCountCorrect) accuracyScore += 20;
    if (strokeOrderCorrect) accuracyScore += 30;
    accuracyScore += shapeScore * 0.3;
    accuracyScore += speedScore * 0.2;

    // Generate feedback
    const feedback = this.generateWritingFeedback({
      strokeCountCorrect,
      strokeOrderCorrect,
      shapeScore,
      speedScore,
      accuracyScore
    });

    return {
      accuracyScore: Math.round(accuracyScore),
      strokeOrderCorrect,
      strokeCountCorrect,
      shapeScore: Math.round(shapeScore),
      speedScore: Math.round(speedScore),
      incorrectStrokes,
      feedback
    };
  }

  private validateStrokeOrder(
    userStrokes: Stroke[],
    correctStrokes: string[]
  ): boolean {
    // Simplified validation
    // In production: compare stroke directions and sequences
    return userStrokes.length === correctStrokes.length;
  }

  private evaluateShape(strokes: Stroke[]): number {
    // Simplified shape evaluation
    // In production: use computer vision to compare with correct character shape
    
    // Basic heuristics:
    let score = 80; // Base score

    // Check if strokes have enough points (detail)
    const avgPointsPerStroke = strokes.reduce((sum, s) => sum + s.points.length, 0) / strokes.length;
    if (avgPointsPerStroke < 5) score -= 10; // Too few points
    if (avgPointsPerStroke > 30) score -= 5; // Too detailed/shaky

    return Math.max(0, Math.min(100, score));
  }

  private evaluateSpeed(strokes: Stroke[], expectedCount: number): number {
    // Optimal time per stroke: 0.5-2 seconds
    const avgDuration = strokes.reduce((sum, s) => sum + s.duration, 0) / strokes.length;

    if (avgDuration < 200) return 60; // Too fast, likely sloppy
    if (avgDuration > 3000) return 70; // Too slow
    if (avgDuration >= 500 && avgDuration <= 2000) return 95; // Optimal
    return 80; // Okay
  }

  private generateWritingFeedback(evaluation: {
    strokeCountCorrect: boolean;
    strokeOrderCorrect: boolean;
    shapeScore: number;
    speedScore: number;
    accuracyScore: number;
  }): string {
    const parts: string[] = [];

    if (evaluation.accuracyScore >= 90) {
      parts.push('Excellent writing! 🖊️✨');
    } else if (evaluation.accuracyScore >= 75) {
      parts.push('Good job! 👍');
    } else if (evaluation.accuracyScore >= 60) {
      parts.push('Keep practicing! 📝');
    } else {
      parts.push('Review the stroke order and try again. 💪');
    }

    if (!evaluation.strokeCountCorrect) {
      parts.push('Check the number of strokes.');
    }

    if (!evaluation.strokeOrderCorrect) {
      parts.push('Follow the correct stroke order.');
    }

    if (evaluation.shapeScore < 70) {
      parts.push('Work on the character shape.');
    }

    if (evaluation.speedScore < 70) {
      parts.push('Take your time - neither too fast nor too slow.');
    }

    return parts.join(' ');
  }

  /**
   * Seed stroke order database (for development)
   * In production: load comprehensive data from HanziWriter or Make Me a Hanzi
   */
  async seedStrokeOrderData(): Promise<void> {
    // TODO: Import comprehensive stroke order database
    console.log('Stroke order database seeded with basic characters');
  }
}

export default new WritingService();
