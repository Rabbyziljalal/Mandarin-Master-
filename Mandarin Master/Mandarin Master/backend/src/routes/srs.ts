import express, { Request, Response } from 'express';
import { body, param, query } from 'express-validator';
import { authenticateToken } from '../utils/auth';
import srsService from '../utils/srs';
import VocabularyCard from '../models/vocabularyCard.model';

const router = express.Router();

/**
 * GET /api/srs/queue
 * Get review queue for authenticated user
 */
router.get('/queue', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const limit = parseInt(req.query.limit as string) || 50;
    const hskLevel = req.query.hskLevel ? parseInt(req.query.hskLevel as string) : undefined;
    const includeNew = req.query.includeNew !== 'false';

    const queue = await srsService.getReviewQueue(userId, {
      limit,
      hskLevel,
      includeNew
    });

    res.json({
      success: true,
      queue,
      totalDue: queue.dueNow.length + queue.dueToday.length
    });
  } catch (error: any) {
    console.error('Error fetching review queue:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch review queue',
      error: error.message
    });
  }
});

/**
 * POST /api/srs/review
 * Record a review attempt
 */
router.post('/review',
  authenticateToken,
  [
    body('cardId').isMongoId().withMessage('Valid card ID required'),
    body('quality').isInt({ min: 0, max: 5 }).withMessage('Quality must be 0-5'),
    body('responseTime').isInt({ min: 0 }).withMessage('Response time required'),
    body('reviewType').optional().isIn(['scheduled', 'practice', 'quiz', 'manual'])
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { cardId, quality, responseTime, reviewType } = req.body;

      const updatedCard = await srsService.recordReview(userId, cardId, {
        quality,
        responseTime,
        reviewType
      });

      res.json({
        success: true,
        card: updatedCard,
        message: 'Review recorded successfully'
      });
    } catch (error: any) {
      console.error('Error recording review:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to record review'
      });
    }
  }
);

/**
 * GET /api/srs/stats
 * Get review statistics
 */
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const stats = await srsService.getReviewStats(userId);

    res.json({
      success: true,
      stats
    });
  } catch (error: any) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics'
    });
  }
});

/**
 * GET /api/srs/weak-words
 * Get words user is struggling with
 */
router.get('/weak-words', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const limit = parseInt(req.query.limit as string) || 20;
    const hskLevel = req.query.hskLevel ? parseInt(req.query.hskLevel as string) : undefined;

    const weakWords = await srsService.getWeakWords(userId, { limit, hskLevel });

    res.json({
      success: true,
      weakWords
    });
  } catch (error: any) {
    console.error('Error fetching weak words:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch weak words'
    });
  }
});

/**
 * POST /api/srs/cards/batch
 * Create multiple vocabulary cards at once
 */
router.post('/cards/batch',
  authenticateToken,
  [
    body('lessonId').isMongoId().withMessage('Valid lesson ID required'),
    body('words').isArray({ min: 1 }).withMessage('At least one word required'),
    body('words.*.word').notEmpty().withMessage('Word required'),
    body('words.*.pinyin').notEmpty().withMessage('Pinyin required'),
    body('words.*.definition').notEmpty().withMessage('Definition required'),
    body('words.*.hskLevel').isInt({ min: 1, max: 6 }).withMessage('Valid HSK level required')
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { lessonId, words } = req.body;

      const cards = await srsService.createCardsFromLesson(userId, lessonId, words);

      res.json({
        success: true,
        cards,
        count: cards.length,
        message: `Created ${cards.length} vocabulary cards`
      });
    } catch (error: any) {
      console.error('Error creating cards:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create vocabulary cards'
      });
    }
  }
);

/**
 * GET /api/srs/cards/:cardId
 * Get single vocabulary card
 */
router.get('/cards/:cardId',
  authenticateToken,
  async (req, res) => {
    try {
      const userId = req.user!.userId;
      const { cardId } = req.params;

      const card = await VocabularyCard.findOne({
        _id: cardId,
        userId
      });

      if (!card) {
        return res.status(404).json({
          success: false,
          message: 'Card not found'
        });
      }

      res.json({
        success: true,
        card
      });
    } catch (error: any) {
      console.error('Error fetching card:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch card'
      });
    }
  }
);

/**
 * DELETE /api/srs/cards/:cardId
 * Delete a vocabulary card
 */
router.delete('/cards/:cardId',
  authenticateToken,
  async (req, res) => {
    try {
      const userId = req.user!.userId;
      const { cardId } = req.params;

      const result = await VocabularyCard.deleteOne({
        _id: cardId,
        userId
      });

      if (result.deletedCount === 0) {
        return res.status(404).json({
          success: false,
          message: 'Card not found'
        });
      }

      res.json({
        success: true,
        message: 'Card deleted successfully'
      });
    } catch (error: any) {
      console.error('Error deleting card:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete card'
      });
    }
  }
);

/**
 * POST /api/srs/cards/:cardId/reset
 * Reset a card to start learning from beginning
 */
router.post('/cards/:cardId/reset',
  authenticateToken,
  async (req, res) => {
    try {
      const userId = req.user!.userId;
      const { cardId } = req.params;

      const card = await srsService.resetCard(userId, cardId);

      res.json({
        success: true,
        card,
        message: 'Card reset successfully'
      });
    } catch (error: any) {
      console.error('Error resetting card:', error);
      res.status(404).json({
        success: false,
        message: error.message || 'Failed to reset card'
      });
    }
  }
);

export default router;
