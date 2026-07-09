import express, { Request, Response } from 'express';
import { query } from 'express-validator';
import { authenticateToken } from '../utils/auth';
import analyticsService from '../utils/analytics';

const router = express.Router();

/**
 * GET /api/analytics/dashboard
 * Get comprehensive analytics dashboard data
 */
router.get('/dashboard', authenticateToken, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const analytics = await analyticsService.getUserAnalytics(userId);

    res.json({
      success: true,
      analytics
    });
  } catch (error: any) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics'
    });
  }
});

/**
 * GET /api/analytics/progress-chart
 * Get time-series data for progress charts
 */
router.get('/progress-chart',
  authenticateToken,
  [
    query('period').isIn(['week', 'month', 'year']).withMessage('Period must be week, month, or year')
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const period = req.query.period as 'week' | 'month' | 'year';

      const chartData = await analyticsService.getProgressTimeSeries(userId, period);

      res.json({
        success: true,
        period,
        data: chartData
      });
    } catch (error: any) {
      console.error('Error fetching progress chart:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch progress chart data'
      });
    }
  }
);

/**
 * GET /api/analytics/heatmap
 * Get activity heatmap data
 */
router.get('/heatmap',
  authenticateToken,
  [
    query('year').isInt({ min: 2020, max: 2030 }).withMessage('Valid year required')
  ],
  async (req: Request, res: Response) => {
    try {
      const userId = req.user!.userId;
      const year = parseInt(req.query.year as string);

      const heatmap = await analyticsService.getActivityHeatmap(userId, year);

      res.json({
        success: true,
        year,
        heatmap
      });
    } catch (error: any) {
      console.error('Error fetching heatmap:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch activity heatmap'
      });
    }
  }
);

/**
 * GET /api/analytics/export
 * Export all user data (GDPR compliance)
 */
router.get('/export', authenticateToken, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const data = await analyticsService.exportUserData(userId);

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="mandarin-master-data-${userId}.json"`);
    
    res.json({
      success: true,
      data
    });
  } catch (error: any) {
    console.error('Error exporting data:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export user data'
    });
  }
});

/**
 * GET /api/analytics/leaderboard
 * Get leaderboard (future feature)
 */
router.get('/leaderboard',
  authenticateToken,
  [
    query('scope').optional().isIn(['global', 'friends']),
    query('metric').optional().isIn(['xp', 'streak', 'lessons']),
    query('limit').optional().isInt({ min: 1, max: 100 })
  ],
  async (req: Request, res: Response) => {
    try {
      const scope = (req.query.scope as any) || 'global';
      const metric = (req.query.metric as any) || 'xp';
      const limit = parseInt(req.query.limit as string) || 10;

      const leaderboard = await analyticsService.getLeaderboard(scope, metric, limit);

      res.json({
        success: true,
        scope,
        metric,
        leaderboard
      });
    } catch (error: any) {
      console.error('Error fetching leaderboard:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch leaderboard'
      });
    }
  }
);

export default router;
