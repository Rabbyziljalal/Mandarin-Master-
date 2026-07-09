import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import { authenticateToken } from '../utils/auth';
import writingService from '../utils/writing';

const router = express.Router();

/**
 * POST /api/writing/evaluate
 * Evaluate character writing attempt
 */
router.post('/evaluate',
  authenticateToken,
  [
    body('character').notEmpty().withMessage('Character required').isLength({ max: 1 }).withMessage('Single character only'),
    body('strokeData').isArray({ min: 1 }).withMessage('Stroke data required'),
    body('strokeData.*.strokeNumber').isInt({ min: 1 }),
    body('strokeData.*.points').isArray({ min: 2 }),
    body('strokeData.*.duration').isInt({ min: 0 }),
    body('hskLevel').optional().isInt({ min: 1, max: 6 }),
    body('lessonId').optional().isMongoId()
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { character, strokeData, hskLevel, lessonId } = req.body;

      const result = await writingService.evaluateWriting(userId, {
        character,
        strokeData,
        hskLevel: hskLevel ? parseInt(hskLevel) : undefined,
        lessonId
      });

      res.json({
        success: true,
        ...result
      });
    } catch (error: any) {
      console.error('Error evaluating writing:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to evaluate writing'
      });
    }
  }
);

/**
 * GET /api/writing/progress
 * Get user's writing progress
 */
router.get('/progress', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const progress = await writingService.getWritingProgress(userId);

    res.json({
      success: true,
      progress
    });
  } catch (error: any) {
    console.error('Error fetching writing progress:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch writing progress'
    });
  }
});

/**
 * GET /api/writing/stroke-order/:character
 * Get stroke order data for a character
 */
router.get('/stroke-order/:character', authenticateToken, async (req, res) => {
  try {
    const { character } = req.params;
    
    if (character.length !== 1) {
      return res.status(400).json({
        success: false,
        message: 'Single character only'
      });
    }

    const strokeOrder = writingService.getStrokeOrder(decodeURIComponent(character));

    res.json({
      success: true,
      character,
      ...strokeOrder
    });
  } catch (error: any) {
    console.error('Error fetching stroke order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stroke order'
    });
  }
});

/**
 * GET /api/writing/history/:character
 * Get writing history for specific character
 */
router.get('/history/:character', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const { character } = req.params;

    if (character.length !== 1) {
      return res.status(400).json({
        success: false,
        message: 'Single character only'
      });
    }

    const history = await writingService.getCharacterHistory(userId, decodeURIComponent(character));

    res.json({
      success: true,
      character,
      history,
      total: history.length
    });
  } catch (error: any) {
    console.error('Error fetching writing history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch writing history'
    });
  }
});

export default router;
