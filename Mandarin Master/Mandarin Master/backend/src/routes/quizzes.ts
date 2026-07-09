import express, { Request, Response } from 'express';
import { body, param } from 'express-validator';
import { authenticateToken } from '../utils/auth';
import quizEngineService from '../utils/quizEngine';
import Quiz from '../models/enhancedQuiz.model';

const router = express.Router();

/**
 * GET /api/quizzes
 * Get all available quizzes
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const hskLevel = req.query.hskLevel ? parseInt(req.query.hskLevel as string) : undefined;
    const quizType = req.query.type as string;

    const query: any = { isActive: true };
    if (hskLevel) query.hskLevel = hskLevel;
    if (quizType) query.quizType = quizType;

    const quizzes = await Quiz.find(query)
      .select('-questions') // Don't send questions in list view
      .sort({ hskLevel: 1, createdAt: -1 });

    res.json({
      success: true,
      quizzes,
      total: quizzes.length
    });
  } catch (error: any) {
    console.error('Error fetching quizzes:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch quizzes'
    });
  }
});

/**
 * GET /api/quizzes/:quizId
 * Get a specific quiz (with questions)
 */
router.get('/:quizId', authenticateToken, async (req, res) => {
  try {
    const { quizId } = req.params;
    const shuffle = req.query.shuffle === 'true';

    const quiz = await quizEngineService.getQuiz(quizId, shuffle);

    res.json({
      success: true,
      quiz
    });
  } catch (error: any) {
    console.error('Error fetching quiz:', error);
    res.status(404).json({
      success: false,
      message: error.message || 'Quiz not found'
    });
  }
});

/**
 * POST /api/quizzes/:quizId/submit
 * Submit quiz answers and get results
 */
router.post('/:quizId/submit',
  authenticateToken,
  [
    body('answers').isArray({ min: 1 }).withMessage('At least one answer required'),
    body('answers.*.questionIndex').isInt({ min: 0 }).withMessage('Valid question index required'),
    body('answers.*.answer').exists().withMessage('Answer required'),
    body('answers.*.timeSpent').isInt({ min: 0 }).withMessage('Time spent required'),
    body('startedAt').isISO8601().withMessage('Valid start time required')
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { quizId } = req.params;
      const { answers, startedAt } = req.body;

      const result = await quizEngineService.submitQuiz(userId, {
        quizId,
        answers,
        startedAt: new Date(startedAt)
      });

      res.json({
        success: true,
        result,
        message: result.passed ? 'Congratulations! You passed! 🎉' : 'Keep studying and try again! 💪'
      });
    } catch (error: any) {
      console.error('Error submitting quiz:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to submit quiz'
      });
    }
  }
);

/**
 * GET /api/quizzes/history/me
 * Get user's quiz attempt history
 */
router.get('/history/me', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const limit = parseInt(req.query.limit as string) || 20;
    const hskLevel = req.query.hskLevel ? parseInt(req.query.hskLevel as string) : undefined;

    const history = await quizEngineService.getUserQuizHistory(userId, {
      limit,
      hskLevel
    });

    res.json({
      success: true,
      history,
      total: history.length
    });
  } catch (error: any) {
    console.error('Error fetching quiz history:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch quiz history'
    });
  }
});

/**
 * GET /api/quizzes/stats/me
 * Get user's quiz statistics
 */
router.get('/stats/me', authenticateToken, async (req, res) => {
  try {
    const userId = req.user!.userId;
    const stats = await quizEngineService.getUserQuizStats(userId);

    res.json({
      success: true,
      stats
    });
  } catch (error: any) {
    console.error('Error fetching quiz stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch quiz statistics'
    });
  }
});

/**
 * POST /api/quizzes/create
 * Create a new quiz (admin or from lesson)
 */
router.post('/create',
  authenticateToken,
  [
    body('title').notEmpty().withMessage('Title required'),
    body('hskLevel').isInt({ min: 1, max: 6 }).withMessage('Valid HSK level required'),
    body('questions').isArray({ min: 1 }).withMessage('At least one question required'),
    body('questions.*.questionType').isIn(['multiple_choice', 'fill_blank', 'listen_select', 'typing', 'pronunciation']),
    body('questions.*.question').notEmpty().withMessage('Question text required'),
    body('questions.*.correctAnswer').exists().withMessage('Correct answer required'),
    body('questions.*.difficulty').isIn(['easy', 'medium', 'hard'])
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const { title, hskLevel, lessonId, questions, quizType, passingScore, timeLimit } = req.body;

      const quiz = await Quiz.create({
        title,
        hskLevel,
        lessonId,
        questions,
        quizType: quizType || 'lesson',
        passingScore: passingScore || 70,
        timeLimit,
        totalPoints: 0, // Will be calculated by pre-save hook
        createdBy: userId
      });

      res.status(201).json({
        success: true,
        quiz,
        message: 'Quiz created successfully'
      });
    } catch (error: any) {
      console.error('Error creating quiz:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create quiz'
      });
    }
  }
);

export default router;
