import VocabularyCard from '../models/vocabularyCard.model';
import ReviewHistory from '../models/reviewHistory.model';
import QuizAttempt from '../models/quizAttempt.model';
import SpeechEvaluation from '../models/speechEvaluation.model';
import WritingAttempt from '../models/writingAttempt.model';
import Streak from '../models/streak.model';
import Progress from '../models/progress.model';
import UserAchievement from '../models/userAchievement.model';
import srsService from './srs';
import quizEngineService from './quizEngine';
import speechService from './speech';
import writingService from './writing';
import gamificationService from './gamification';
import mongoose from 'mongoose';

/**
 * Analytics Service
 * Aggregates data from all learning systems for comprehensive insights
 */

export interface UserAnalytics {
  overview: OverviewStats;
  learning: LearningStats;
  performance: PerformanceStats;
  engagement: EngagementStats;
  achievements: AchievementStats;
  recommendations: string[];
}

export interface OverviewStats {
  totalXP: number;
  currentLevel: number;
  currentStreak: number;
  longestStreak: number;
  totalStudyTime: number; // minutes (estimated)
  joinedDate: Date;
  daysActive: number;
}

export interface LearningStats {
  vocabularyCards: {
    total: number;
    new: number;
    learning: number;
    review: number;
    mature: number;
    dueToday: number;
  };
  lessons: {
    completed: number;
    inProgress: number;
    currentHSKLevel: number;
  };
  quizzes: {
    total: number;
    passed: number;
    averageScore: number;
  };
}

export interface PerformanceStats {
  vocabulary: {
    retentionRate: number;
    averageEaseFactor: number;
    weakWords: number;
  };
  pronunciation: {
    averageScore: number;
    totalAttempts: number;
    improvement: number;
  };
  writing: {
    averageAccuracy: number;
    totalAttempts: number;
    masteredCharacters: number;
  };
  quizPerformance: {
    accuracy: number;
    strongestAreas: string[];
    weakestAreas: string[];
  };
}

export interface EngagementStats {
  streak: {
    current: number;
    longest: number;
    freezesAvailable: number;
  };
  studyPattern: {
    frequency: 'daily' | 'frequent' | 'occasional' | 'rare';
    averageSessionDuration: number;
    preferredTimeOfDay?: 'morning' | 'afternoon' | 'evening';
  };
  activityBreakdown: {
    lessons: number;
    reviews: number;
    quizzes: number;
    speech: number;
    writing: number;
  };
}

export interface AchievementStats {
  total: number;
  unlocked: number;
  locked: number;
  recentUnlocks: any[];
  progressToNext: Array<{
    achievement: string;
    progress: number;
    remaining: number;
  }>;
}

class AnalyticsService {
  /**
   * Get comprehensive analytics for a user
   */
  async getUserAnalytics(userId: string): Promise<UserAnalytics> {
    const userIdObj = new mongoose.Types.ObjectId(userId);

    // Fetch all data in parallel
    const [
      progress,
      levelInfo,
      streak,
      srsStats,
      quizStats,
      speechProgress,
      writingProgress,
      achievements
    ] = await Promise.all([
      Progress.findOne({ userId: userIdObj }),
      gamificationService.getLevelInfo(userId),
      gamificationService.getStreak(userId),
      srsService.getReviewStats(userId),
      quizEngineService.getUserQuizStats(userId),
      speechService.getPronunciationProgress(userId),
      writingService.getWritingProgress(userId),
      gamificationService.getUserAchievements(userId)
    ]);

    // Build overview
    const overview: OverviewStats = {
      totalXP: levelInfo.currentXP,
      currentLevel: levelInfo.currentLevel,
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      totalStudyTime: this.estimateStudyTime({
        lessons: progress?.lessonsCompleted?.length || 0,
        reviews: srsStats.totalCards,
        quizzes: quizStats.totalQuizzes,
        speech: speechProgress.totalAttempts,
        writing: writingProgress.totalAttempts
      }),
      joinedDate: progress?.createdAt || new Date(),
      daysActive: streak.totalActiveDays
    };

    // Build learning stats
    const learning: LearningStats = {
      vocabularyCards: {
        total: srsStats.totalCards,
        new: srsStats.new,
        learning: srsStats.learning,
        review: srsStats.review,
        mature: srsStats.mature,
        dueToday: srsStats.dueToday
      },
      lessons: {
        completed: progress?.lessonsCompleted?.length || 0,
        inProgress: 0, // Would track in separate collection
        currentHSKLevel: progress?.hskLevel || 1
      },
      quizzes: {
        total: quizStats.totalQuizzes,
        passed: quizStats.totalPassed,
        averageScore: quizStats.averageScore
      }
    };

    // Build performance stats
    const performanceData: PerformanceStats = {
      vocabulary: {
        retentionRate: srsStats.retentionRate,
        averageEaseFactor: srsStats.averageEaseFactor,
        weakWords: srsStats.overdue
      },
      pronunciation: {
        averageScore: speechProgress.averageScore,
        totalAttempts: speechProgress.totalAttempts,
        improvement: speechProgress.improvement
      },
      writing: {
        averageAccuracy: writingProgress.averageAccuracy,
        totalAttempts: writingProgress.totalAttempts,
        masteredCharacters: writingProgress.masteredCharacters.length
      },
      quizPerformance: {
        accuracy: quizStats.averageAccuracy,
        strongestAreas: quizStats.strongestAreas,
        weakestAreas: quizStats.weakestAreas
      }
    };

    // Build engagement stats
    const engagement: EngagementStats = {
      streak: {
        current: streak.currentStreak,
        longest: streak.longestStreak,
        freezesAvailable: streak.freezesAvailable
      },
      studyPattern: {
        frequency: this.determineStudyFrequency(streak.totalActiveDays),
        averageSessionDuration: 15, // Would calculate from session data
        preferredTimeOfDay: undefined // Would analyze from timestamps
      },
      activityBreakdown: {
        lessons: progress?.lessonsCompleted?.length || 0,
        reviews: srsStats.totalCards,
        quizzes: quizStats.totalQuizzes,
        speech: speechProgress.totalAttempts,
        writing: writingProgress.totalAttempts
      }
    };

    // Build achievement stats
    const achievementData: AchievementStats = {
      total: achievements.unlocked.length + achievements.locked.length,
      unlocked: achievements.unlocked.length,
      locked: achievements.locked.length,
      recentUnlocks: achievements.unlocked.slice(0, 5),
      progressToNext: [] // Would calculate progress toward locked achievements
    };

    // Generate recommendations
    const recommendations = await this.generateRecommendations({
      srsStats,
      quizStats,
      speechProgress,
      writingProgress,
      streak
    });

    return {
      overview,
      learning,
      performance: performanceData,
      engagement,
      achievements: achievementData,
      recommendations
    };
  }

  /**
   * Get time-series data for charts
   */
  async getProgressTimeSeries(
    userId: string,
    period: 'week' | 'month' | 'year'
  ): Promise<{
    dates: string[];
    xpGained: number[];
    reviewsCompleted: number[];
    quizzesTaken: number[];
    averageScores: number[];
  }> {
    const userIdObj = new mongoose.Types.ObjectId(userId);
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case 'year':
        startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        break;
    }

    // Aggregate review history by day
    const reviewsPerDay = await ReviewHistory.aggregate([
      {
        $match: {
          userId: userIdObj,
          reviewedAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$reviewedAt' }
          },
          count: { $sum: 1 },
          avgQuality: { $avg: '$quality' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Aggregate quiz attempts by day
    const quizzesPerDay = await QuizAttempt.aggregate([
      {
        $match: {
          userId: userIdObj,
          completedAt: { $gte: startDate },
          status: 'completed'
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$completedAt' }
          },
          count: { $sum: 1 },
          avgScore: { $avg: '$totalScore' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Merge data - would need XP history in production
    const dates = [...new Set([
      ...reviewsPerDay.map(r => r._id),
      ...quizzesPerDay.map(q => q._id)
    ])].sort();

    const reviewMap = new Map(reviewsPerDay.map(r => [r._id, r]));
    const quizMap = new Map(quizzesPerDay.map(q => [q._id, q]));

    return {
      dates,
      xpGained: dates.map(() => 0), // Would calculate from XP history
      reviewsCompleted: dates.map(d => reviewMap.get(d)?.count || 0),
      quizzesTaken: dates.map(d => quizMap.get(d)?.count || 0),
      averageScores: dates.map(d => quizMap.get(d)?.avgScore || 0)
    };
  }

  /**
   * Get heatmap data (study activity by day)
   */
  async getActivityHeatmap(
    userId: string,
    year: number
  ): Promise<Record<string, number>> {
    const userIdObj = new mongoose.Types.ObjectId(userId);
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    // Aggregate all activity
    const [reviews, quizzes, speech, writing] = await Promise.all([
      ReviewHistory.aggregate([
        {
          $match: {
            userId: userIdObj,
            reviewedAt: { $gte: startDate, $lte: endDate }
          }
        },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$reviewedAt' } },
            count: { $sum: 1 }
          }
        }
      ]),
      QuizAttempt.aggregate([
        {
          $match: {
            userId: userIdObj,
            completedAt: { $gte: startDate, $lte: endDate },
            status: 'completed'
          }
        },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$completedAt' } },
            count: { $sum: 1 }
          }
        }
      ]),
      SpeechEvaluation.aggregate([
        {
          $match: {
            userId: userIdObj,
            evaluatedAt: { $gte: startDate, $lte: endDate }
          }
        },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$evaluatedAt' } },
            count: { $sum: 1 }
          }
        }
      ]),
      WritingAttempt.aggregate([
        {
          $match: {
            userId: userIdObj,
            createdAt: { $gte: startDate, $lte: endDate }
          }
        },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            count: { $sum: 1 }
          }
        }
      ])
    ]);

    // Merge all activities
    const heatmap: Record<string, number> = {};
    
    [...reviews, ...quizzes, ...speech, ...writing].forEach(item => {
      heatmap[item._id] = (heatmap[item._id] || 0) + item.count;
    });

    return heatmap;
  }

  /**
   * Get leaderboard (for competitive features - future)
   */
  async getLeaderboard(
    scope: 'global' | 'friends',
    metric: 'xp' | 'streak' | 'lessons',
    limit: number = 10
  ): Promise<Array<{
    userId: string;
    username?: string;
    value: number;
    rank: number;
  }>> {
    // Placeholder - would implement with proper user relationships
    return [];
  }

  /**
   * Export user data (GDPR compliance)
   */
  async exportUserData(userId: string): Promise<any> {
    const userIdObj = new mongoose.Types.ObjectId(userId);

    const [
      progress,
      vocabularyCards,
      reviews,
      quizAttempts,
      speechEvals,
      writingAttempts,
      streak,
      achievements
    ] = await Promise.all([
      Progress.findOne({ userId: userIdObj }),
      VocabularyCard.find({ userId: userIdObj }),
      ReviewHistory.find({ userId: userIdObj }),
      QuizAttempt.find({ userId: userIdObj }),
      SpeechEvaluation.find({ userId: userIdObj }),
      WritingAttempt.find({ userId: userIdObj }),
      Streak.findOne({ userId: userIdObj }),
      UserAchievement.find({ userId: userIdObj }).populate('achievementId')
    ]);

    return {
      progress,
      vocabularyCards,
      reviews,
      quizAttempts,
      speechEvaluations: speechEvals,
      writingAttempts,
      streak,
      achievements,
      exportedAt: new Date()
    };
  }

  /**
   * Private helper methods
   */

  private estimateStudyTime(activity: {
    lessons: number;
    reviews: number;
    quizzes: number;
    speech: number;
    writing: number;
  }): number {
    // Estimate in minutes
    return (
      activity.lessons * 15 +
      activity.reviews * 0.5 +
      activity.quizzes * 10 +
      activity.speech * 2 +
      activity.writing * 3
    );
  }

  private determineStudyFrequency(daysActive: number): EngagementStats['studyPattern']['frequency'] {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    if (daysActive >= 25) return 'daily';
    if (daysActive >= 15) return 'frequent';
    if (daysActive >= 5) return 'occasional';
    return 'rare';
  }

  private async generateRecommendations(data: {
    srsStats: any;
    quizStats: any;
    speechProgress: any;
    writingProgress: any;
    streak: any;
  }): Promise<string[]> {
    const recommendations: string[] = [];

    // SRS recommendations
    if (data.srsStats.overdue > 20) {
      recommendations.push('You have many overdue reviews. Try to review at least 10 cards today.');
    }

    if (data.srsStats.retentionRate < 70) {
      recommendations.push('Your retention rate is below 70%. Focus on reviewing weak words more frequently.');
    }

    // Quiz recommendations
    if (data.quizStats.averageScore < 75) {
      recommendations.push('Quiz scores suggest you should review lessons before proceeding to new material.');
    }

    // Streak recommendations
    if (data.streak.currentStreak >= 7 && data.streak.freezesAvailable < 2) {
      recommendations.push('Great 7-day streak! Consider earning more streak freezes for protection.');
    }

    // Pronunciation
    if (data.speechProgress.totalAttempts > 0 && data.speechProgress.averageScore < 75) {
      recommendations.push('Practice pronunciation more. Focus on tone accuracy.');
    }

    // Writing
    if (data.writingProgress.strugglingCharacters?.length > 5) {
      recommendations.push(`You're struggling with ${data.writingProgress.strugglingCharacters.length} characters. Review stroke order.`);
    }

    // Default encouragement
    if (recommendations.length === 0) {
      recommendations.push('You\'re doing great! Keep up the consistent practice. 🌟');
    }

    return recommendations.slice(0, 5);
  }
}

export default new AnalyticsService();
