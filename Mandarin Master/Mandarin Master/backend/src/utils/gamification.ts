import Streak, { IStreak } from '../models/streak.model';
import Achievement, { IAchievement } from '../models/achievement.model';
import UserAchievement from '../models/userAchievement.model';
import User from '../models/user.model';
import Progress from '../models/progress.model';
import mongoose from 'mongoose';

/**
 * Gamification Service
 * Handles XP, streaks, levels, badges, and achievements
 */

export interface XPEarned {
  amount: number;
  source: 'lesson' | 'quiz' | 'review' | 'writing' | 'speech' | 'daily_goal' | 'streak_bonus';
  multiplier?: number;
  leveledUp?: boolean;
  newLevel?: number;
}

export interface LevelInfo {
  currentLevel: number;
  currentXP: number;
  xpForNextLevel: number;
  xpToNextLevel: number;
  progress: number; // Percentage
}

class GamificationService {
  // XP requirements for each level (exponential growth)
  private calculateXPForLevel(level: number): number {
    return Math.floor(100 * Math.pow(1.5, level - 1));
  }

  // Calculate level from XP
  private calculateLevelFromXP(xp: number): { level: number; xpInCurrentLevel: number } {
    let level = 1;
    let totalXP = 0;
    
    while (true) {
      const xpNeeded = this.calculateXPForLevel(level);
      if (totalXP + xpNeeded > xp) {
        return {
          level,
          xpInCurrentLevel: xp - totalXP
        };
      }
      totalXP += xpNeeded;
      level++;
    }
  }

  /**
   * Award XP to user and check for level up
   */
  async awardXP(
    userId: string,
    amount: number,
    source: XPEarned['source'],
    multiplier: number = 1
  ): Promise<XPEarned> {
    const userIdObj = new mongoose.Types.ObjectId(userId);
    
    // Get user's progress
    const progress = await Progress.findOne({ userId: userIdObj });
    if (!progress) {
      throw new Error('User progress not found');
    }

    const oldXP = progress.xp || 0;
    const oldLevel = this.calculateLevelFromXP(oldXP);
    
    // Calculate actual XP with multiplier
    const actualXP = Math.floor(amount * multiplier);
    const newXP = oldXP + actualXP;
    
    // Update XP
    progress.xp = newXP;
    await progress.save();

    const newLevel = this.calculateLevelFromXP(newXP);
    const leveledUp = newLevel.level > oldLevel.level;

    // Check for level-based achievements
    if (leveledUp) {
      await this.checkAchievements(userId, 'level_reached', newLevel.level);
    }

    return {
      amount: actualXP,
      source,
      multiplier,
      leveledUp,
      newLevel: leveledUp ? newLevel.level : undefined
    };
  }

  /**
   * Get user's level information
   */
  async getLevelInfo(userId: string): Promise<LevelInfo> {
    const progress = await Progress.findOne({
      userId: new mongoose.Types.ObjectId(userId)
    });

    const xp = progress?.xp || 0;
    const { level, xpInCurrentLevel } = this.calculateLevelFromXP(xp);
    const xpForNextLevel = this.calculateXPForLevel(level + 1);
    const progressPercentage = (xpInCurrentLevel / xpForNextLevel) * 100;

    return {
      currentLevel: level,
      currentXP: xp,
      xpForNextLevel,
      xpToNextLevel: xpForNextLevel - xpInCurrentLevel,
      progress: Math.round(progressPercentage * 100) / 100
    };
  }

  /**
   * Update user streak
   */
  async updateStreak(
    userId: string,
    activityType: 'lesson' | 'quiz' | 'review'
  ): Promise<IStreak> {
    const userIdObj = new mongoose.Types.ObjectId(userId);
    const now = new Date();
    const today = new Date(now.setHours(0, 0, 0, 0));

    let streak = await Streak.findOne({ userId: userIdObj });

    if (!streak) {
      // Create new streak
      streak = await Streak.create({
        userId: userIdObj,
        currentStreak: 1,
        longestStreak: 1,
        lastActivityDate: now,
        streakStartDate: today,
        todayCompleted: true,
        activitiesCompletedToday: [activityType],
        totalActiveDays: 1,
        weeklyStreak: 1,
        monthlyStreak: 1
      });

      // Award achievement for first day
      await this.checkAchievements(userId, 'streak_days', 1);
      
      return streak;
    }

    const lastActivity = new Date(streak.lastActivityDate);
    lastActivity.setHours(0, 0, 0, 0);
    
    const daysDifference = Math.floor(
      (today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDifference === 0) {
      // Same day - just add activity
      if (!streak.activitiesCompletedToday.includes(activityType)) {
        streak.activitiesCompletedToday.push(activityType);
      }
      streak.lastActivityDate = now;
    } else if (daysDifference === 1) {
      // Consecutive day - increment streak
      streak.currentStreak++;
      streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);
      streak.totalActiveDays++;
      streak.lastActivityDate = now;
      streak.todayCompleted = true;
      streak.activitiesCompletedToday = [activityType];

      // Award streak-based XP bonus
      const bonusXP = Math.min(streak.currentStreak * 5, 100); // Max 100 XP
      await this.awardXP(userId, bonusXP, 'streak_bonus');

      // Check streak achievements
      await this.checkAchievements(userId, 'streak_days', streak.currentStreak);
    } else if (daysDifference === 2 && streak.freezesAvailable > 0) {
      // Missed one day but can use freeze
      // Auto-use freeze to preserve streak
      streak.freezesUsed++;
      streak.freezesAvailable--;
      streak.lastFreezeDate = now;
      streak.lastActivityDate = now;
      streak.todayCompleted = true;
      streak.activitiesCompletedToday = [activityType];
    } else {
      // Streak broken
      streak.currentStreak = 1;
      streak.streakStartDate = today;
      streak.lastActivityDate = now;
      streak.todayCompleted = true;
      streak.activitiesCompletedToday = [activityType];
      streak.totalActiveDays++;
    }

    // Update weekly/monthly streaks
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // This is simplified - in production, track daily in separate collection
    streak.weeklyStreak = Math.min(streak.currentStreak, 7);
    streak.monthlyStreak = Math.min(streak.currentStreak, 30);

    await streak.save();
    return streak;
  }

  /**
   * Use a streak freeze manually
   */
  async useStreakFreeze(userId: string): Promise<IStreak> {
    const streak = await Streak.findOne({
      userId: new mongoose.Types.ObjectId(userId)
    });

    if (!streak) {
      throw new Error('Streak not found');
    }

    if (streak.freezesAvailable <= 0) {
      throw new Error('No streak freezes available');
    }

    streak.freezesAvailable--;
    streak.freezesUsed++;
    streak.lastFreezeDate = new Date();

    await streak.save();
    return streak;
  }

  /**
   * Get or create user streak
   */
  async getStreak(userId: string): Promise<IStreak> {
    let streak = await Streak.findOne({
      userId: new mongoose.Types.ObjectId(userId)
    });

    if (!streak) {
      streak = await Streak.create({
        userId: new mongoose.Types.ObjectId(userId),
        currentStreak: 0,
        longestStreak: 0,
        lastActivityDate: new Date(),
        streakStartDate: new Date()
      });
    }

    return streak;
  }

  /**
   * Check and unlock achievements
   */
  async checkAchievements(
    userId: string,
    criteriaType: string,
    value: number
  ): Promise<IAchievement[]> {
    const userIdObj = new mongoose.Types.ObjectId(userId);

    // Find matching achievements
    const achievements = await Achievement.find({
      'criteria.type': criteriaType,
      'criteria.threshold': { $lte: value },
      isActive: true
    });

    const unlocked: IAchievement[] = [];

    for (const achievement of achievements) {
      // Check if already unlocked
      const existing = await UserAchievement.findOne({
        userId: userIdObj,
        achievementId: achievement._id
      });

      if (!existing) {
        // Unlock achievement
        await UserAchievement.create({
          userId: userIdObj,
          achievementId: achievement._id,
          unlockedAt: new Date(),
          progress: 100
        });

        // Award XP
        await this.awardXP(userId, achievement.xpReward, 'daily_goal');
        
        unlocked.push(achievement);
      }
    }

    return unlocked;
  }

  /**
   * Get user's achievements
   */
  async getUserAchievements(userId: string): Promise<{
    unlocked: any[];
    locked: IAchievement[];
    totalUnlocked: number;
    totalXPFromAchievements: number;
  }> {
    const userIdObj = new mongoose.Types.ObjectId(userId);

    const unlockedData = await UserAchievement.find({
      userId: userIdObj
    }).populate('achievementId');

    const allAchievements = await Achievement.find({ isActive: true });

    const unlockedIds = new Set(
      unlockedData.map((ua: any) => ua.achievementId._id.toString())
    );

    const locked = allAchievements.filter(
      (a) => !unlockedIds.has(a._id.toString())
    );

    const totalXP = unlockedData.reduce(
      (sum, ua: any) => sum + (ua.achievementId.xpReward || 0),
      0
    );

    return {
      unlocked: unlockedData.map((ua: any) => ({
        ...ua.achievementId.toObject(),
        unlockedAt: ua.unlockedAt
      })),
      locked,
      totalUnlocked: unlockedData.length,
      totalXPFromAchievements: totalXP
    };
  }

  /**
   * Initialize default achievements (call once on app setup)
   */
  async seedAchievements(): Promise<void> {
    const defaultAchievements = [
      // Streak achievements
      {
        key: 'streak_3',
        name: '3 Day Streak',
        description: 'Study for 3 days in a row',
        category: 'streak',
        tier: 'bronze',
        xpReward: 50,
        criteria: { type: 'streak_days', threshold: 3 }
      },
      {
        key: 'streak_7',
        name: 'Week Warrior',
        description: 'Study for 7 days in a row',
        category: 'streak',
        tier: 'silver',
        xpReward: 150,
        criteria: { type: 'streak_days', threshold: 7 }
      },
      {
        key: 'streak_30',
        name: 'Month Master',
        description: 'Study for 30 days in a row',
        category: 'streak',
        tier: 'gold',
        xpReward: 500,
        criteria: { type: 'streak_days', threshold: 30 }
      },
      {
        key: 'streak_100',
        name: 'Century Scholar',
        description: 'Study for 100 days in a row',
        category: 'streak',
        tier: 'diamond',
        xpReward: 2000,
        criteria: { type: 'streak_days', threshold: 100 }
      },

      // Lesson achievements
      {
        key: 'lesson_10',
        name: 'Getting Started',
        description: 'Complete 10 lessons',
        category: 'milestone',
        tier: 'bronze',
        xpReward: 100,
        criteria: { type: 'lesson_count', threshold: 10 }
      },
      {
        key: 'lesson_50',
        name: 'Dedicated Learner',
        description: 'Complete 50 lessons',
        category: 'milestone',
        tier: 'silver',
        xpReward: 300,
        criteria: { type: 'lesson_count', threshold: 50 }
      },
      {
        key: 'lesson_100',
        name: 'Century of Learning',
        description: 'Complete 100 lessons',
        category: 'milestone',
        tier: 'gold',
        xpReward: 800,
        criteria: { type: 'lesson_count', threshold: 100 }
      },

      // Level achievements
      {
        key: 'level_5',
        name: 'Rising Star',
        description: 'Reach level 5',
        category: 'milestone',
        tier: 'bronze',
        xpReward: 50,
        criteria: { type: 'level_reached', threshold: 5 }
      },
      {
        key: 'level_10',
        name: 'Double Digits',
        description: 'Reach level 10',
        category: 'milestone',
        tier: 'silver',
        xpReward: 150,
        criteria: { type: 'level_reached', threshold: 10 }
      },
      {
        key: 'level_25',
        name: 'Quarter Century',
        description: 'Reach level 25',
        category: 'milestone',
        tier: 'gold',
        xpReward: 500,
        criteria: { type: 'level_reached', threshold: 25 }
      },

      // Mastery achievements
      {
        key: 'vocab_100',
        name: 'Vocabulary Builder',
        description: 'Master 100 vocabulary cards',
        category: 'mastery',
        tier: 'silver',
        xpReward: 200,
        criteria: { type: 'vocab_mastered', threshold: 100 }
      },
      {
        key: 'vocab_500',
        name: 'Word Wizard',
        description: 'Master 500 vocabulary cards',
        category: 'mastery',
        tier: 'gold',
        xpReward: 800,
        criteria: { type: 'vocab_mastered', threshold: 500 }
      }
    ];

    for (const achData of defaultAchievements) {
      await Achievement.findOneAndUpdate(
        { key: achData.key },
        achData,
        { upsert: true, new: true }
      );
    }
  }

  /**
   * Calculate XP for activity
   */
  getXPForActivity(
    activity: 'lesson' | 'quiz' | 'review' | 'writing' | 'speech',
    performance?: number // 0-100 score
  ): number {
    const baseXP: Record<string, number> = {
      lesson: 50,
      quiz: 30,
      review: 10,
      writing: 20,
      speech: 25
    };

    let xp = baseXP[activity] || 10;

    // Bonus XP for high performance
    if (performance !== undefined) {
      if (performance >= 90) {
        xp = Math.floor(xp * 1.5); // 50% bonus
      } else if (performance >= 80) {
        xp = Math.floor(xp * 1.25); // 25% bonus
      }
    }

    return xp;
  }
}

export default new GamificationService();
