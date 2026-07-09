import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import { authenticateToken } from '../utils/auth';
import gamificationService from '../utils/gamification';
import Achievement from '../models/achievement.model';

const router = express.Router();

/**
 * GET /api/gamification/level
 * Get user's current level and XP info
 */
router.get('/level', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const levelInfo = await gamificationService.getLevelInfo(userId);

    res.json({
      success: true,
      levelInfo
    });
  } catch (error: any) {
    console.error('Error fetching level info:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch level information'
    });
  }
});

/**
 * GET /api/gamification/streak
 * Get user's streak information
 */
router.get('/streak', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const streak = await gamificationService.getStreak(userId);

    res.json({
      success: true,
      streak
    });
  } catch (error: any) {
    console.error('Error fetching streak:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch streak information'
    });
  }
});

/**
 * POST /api/gamification/streak/freeze
 * Use a streak freeze
 */
router.post('/streak/freeze', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const streak = await gamificationService.useStreakFreeze(userId);

    res.json({
      success: true,
      streak,
      message: 'Streak freeze used successfully'
    });
  } catch (error: any) {
    console.error('Error using streak freeze:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to use streak freeze'
    });
  }
});

/**
 * GET /api/gamification/achievements
 * Get all achievements (unlocked and locked)
 */
router.get('/achievements', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const achievements = await gamificationService.getUserAchievements(userId);

    res.json({
      success: true,
      ...achievements
    });
  } catch (error: any) {
    console.error('Error fetching achievements:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch achievements'
    });
  }
});

/**
 * GET /api/gamification/achievements/all
 * Get all possible achievements (admin/reference)
 */
router.get('/achievements/all', async (req, res) => {
  try {
    const achievements = await Achievement.find({ isActive: true }).sort({ tier: 1, xpReward: 1 });

    res.json({
      success: true,
      achievements,
      total: achievements.length
    });
  } catch (error: any) {
    console.error('Error fetching all achievements:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch achievements'
    });
  }
});

/**
 * POST /api/gamification/xp (Internal use only - called by other services)
 * Award XP to user
 */
router.post('/xp',
  authenticateToken,
  [
    body('amount').isInt({ min: 1 }).withMessage('Amount must be positive'),
    body('source').isIn(['lesson', 'quiz', 'review', 'writing', 'speech', 'daily_goal', 'streak_bonus']),
    body('multiplier').optional().isFloat({ min: 1 })
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { amount, source, multiplier } = req.body;

      const result = await gamificationService.awardXP(userId, amount, source, multiplier);

      res.json({
        success: true,
        ...result,
        message: result.leveledUp 
          ? `🎉 Level up! You've reached level ${result.newLevel}!`
          : `Earned ${result.amount} XP!`
      });
    } catch (error: any) {
      console.error('Error awarding XP:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to award XP'
      });
    }
  }
);

/**
 * POST /api/gamification/seed-achievements (Admin only)
 * Initialize default achievements
 */
router.post('/seed-achievements', async (req: Request, res: Response) => {
  try {
    // In production, add admin authentication
    await gamificationService.seedAchievements();

    res.json({
      success: true,
      message: 'Default achievements seeded successfully'
    });
  } catch (error: any) {
    console.error('Error seeding achievements:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to seed achievements'
    });
  }
});

export default router;
