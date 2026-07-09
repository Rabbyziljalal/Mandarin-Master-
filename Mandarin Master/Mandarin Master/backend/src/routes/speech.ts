import express, { Request, Response } from 'express';
import { body } from 'express-validator';
import multer from 'multer';
import { authenticateToken } from '../utils/auth';
import speechService from '../utils/speech';

const router = express.Router();

// Configure multer for audio uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['audio/webm', 'audio/mp3', 'audio/wav', 'audio/ogg', 'audio/mpeg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only audio files allowed.'));
    }
  }
});

/**
 * POST /api/speech/evaluate
 * Evaluate pronunciation from uploaded audio
 */
router.post('/evaluate',
  authenticateToken,
  upload.single('audio'),
  [
    body('text').notEmpty().withMessage('Text required'),
    body('pinyin').notEmpty().withMessage('Pinyin required'),
    body('duration').isFloat({ min: 0 }).withMessage('Duration required'),
    body('hskLevel').optional().isInt({ min: 1, max: 6 }),
    body('lessonId').optional().isMongoId()
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'Audio file required'
        });
      }

      const { text, pinyin, duration, hskLevel, lessonId } = req.body;

      const result = await speechService.evaluateSpeech(userId, {
        text,
        pinyin,
        audioFile: req.file,
        duration: parseFloat(duration),
        hskLevel: hskLevel ? parseInt(hskLevel) : undefined,
        lessonId
      });

      res.json({
        success: true,
        ...result
      });
    } catch (error: any) {
      console.error('Error evaluating speech:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to evaluate speech'
      });
    }
  }
);

/**
 * GET /api/speech/progress
 * Get user's pronunciation progress
 */
router.get('/progress', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const progress = await speechService.getPronunciationProgress(userId);

    res.json({
      success: true,
      progress
    });
  } catch (error: any) {
    console.error('Error fetching speech progress:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch pronunciation progress'
    });
  }
});

/**
 * GET /api/speech/history/:text
 * Get pronunciation history for specific word/phrase
 */
router.get('/history/:text', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const { text } = req.params;

    const history = await speechService.getWordPronunciationHistory(userId, decodeURIComponent(text));

    res.json({
      success: true,
      history,
      total: history.length
    });
  } catch (error: any) {
    console.error('Error fetching pronunciation history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch pronunciation history'
    });
  }
});

export default router;
