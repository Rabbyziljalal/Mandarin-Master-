import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import { authenticateToken } from '../utils/auth';
import adaptiveLearningService from '../utils/adaptiveLearning';

const router = express.Router();

/**
 * GET /api/adaptive/profile
 * Get user's learning profile
 */
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const profile = await adaptiveLearningService.generateLearningProfile(userId);

    res.json({
      success: true,
      profile
    });
  } catch (error: any) {
    console.error('Error generating learning profile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate learning profile'
    });
  }
});

/**
 * GET /api/adaptive/recommendations
 * Get personalized recommendations
 */
router.get('/recommendations', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const limit = parseInt(req.query.limit as string) || 5;

    const recommendations = await adaptiveLearningService.getRecommendations(userId, limit);

    res.json({
      success: true,
      recommendations,
      total: recommendations.length
    });
  } catch (error: any) {
    console.error('Error getting recommendations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get recommendations'
    });
  }
});

/**
 * POST /api/adaptive/study-plan
 * Generate AI-powered study plan
 */
router.post('/study-plan',
  authenticateToken,
  [
    body('timeAvailable').isInt({ min: 5, max: 300 }).withMessage('Time available must be 5-300 minutes')
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { timeAvailable } = req.body;

      const studyPlan = await adaptiveLearningService.generateAIStudyPlan(userId, timeAvailable);

      res.json({
        success: true,
        ...studyPlan
      });
    } catch (error: any) {
      console.error('Error generating study plan:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to generate study plan'
      });
    }
  }
);

export default router;
