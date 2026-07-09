import VocabularyCard, { IVocabularyCard } from '../models/vocabularyCard.model';
import ReviewHistory from '../models/reviewHistory.model';
import mongoose from 'mongoose';

/**
 * Spaced Repetition System Service
 * Implements SM-2 (SuperMemo 2) algorithm for optimal review scheduling
 * 
 * SM-2 Algorithm Overview:
 * - Quality rating: 0-5 (0: complete blackout, 5: perfect recall)
 * - Ease Factor (EF): Multiplier for interval growth (min 1.3)
 * - Interval: Days until next review
 * - Repetition count: Number of successful reviews
 */

export interface ReviewResult {
  quality: number; // 0-5 rating
  responseTime: number; // milliseconds
  reviewType?: 'scheduled' | 'practice' | 'quiz' | 'manual';
}

export interface ReviewQueue {
  dueNow: IVocabularyCard[];
  dueToday: IVocabularyCard[];
  dueSoon: IVocabularyCard[];
  new: IVocabularyCard[];
}

class SRSService {
  /**
   * Calculate next review date using SM-2 algorithm
   * @param card - The vocabulary card
   * @param quality - User's recall quality (0-5)
   * @returns Updated card properties
   */
  calculateNextReview(
    card: IVocabularyCard,
    quality: number
  ): {
    easeFactor: number;
    interval: number;
    repetitionCount: number;
    nextReviewDate: Date;
    status: IVocabularyCard['status'];
  } {
    if (quality < 0 || quality > 5) {
      throw new Error('Quality must be between 0 and 5');
    }

    let { easeFactor, interval, repetitionCount } = card;

    // SM-2 formula: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    if (quality >= 3) {
      // Correct response
      easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
      easeFactor = Math.max(1.3, easeFactor); // Minimum EF is 1.3
      repetitionCount++;

      // Calculate interval
      if (repetitionCount === 1) {
        interval = 1; // 1 day
      } else if (repetitionCount === 2) {
        interval = 6; // 6 days
      } else {
        interval = Math.round(interval * easeFactor);
      }
    } else {
      // Incorrect response - reset but keep some memory
      repetitionCount = 0;
      interval = 1;
      // Reduce ease factor for difficulty
      easeFactor = Math.max(1.3, easeFactor - 0.2);
    }

    // Calculate next review date
    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + interval);

    // Determine card status
    let status: IVocabularyCard['status'];
    if (quality < 3) {
      status = 'lapsed';
    } else if (repetitionCount === 0) {
      status = 'new';
    } else if (repetitionCount < 3) {
      status = 'learning';
    } else if (interval < 21) {
      status = 'review';
    } else {
      status = 'mature';
    }

    return {
      easeFactor,
      interval,
      repetitionCount,
      nextReviewDate,
      status
    };
  }

  /**
   * Record a review attempt and update card
   */
  async recordReview(
    userId: string,
    cardId: string,
    result: ReviewResult
  ): Promise<IVocabularyCard> {
    const card = await VocabularyCard.findOne({
      _id: cardId,
      userId: new mongoose.Types.ObjectId(userId)
    });

    if (!card) {
      throw new Error('Vocabulary card not found');
    }

    const wasCorrect = result.quality >= 3;

    // Calculate new SRS values
    const updates = this.calculateNextReview(card, result.quality);

    // Update performance metrics
    if (wasCorrect) {
      card.correctCount++;
    } else {
      card.incorrectCount++;
      if (card.status === 'mature' || card.status === 'review') {
        card.lapseCount++;
      }
    }

    // Update average response time (exponential moving average)
    if (card.averageResponseTime) {
      card.averageResponseTime = 
        (card.averageResponseTime * 0.7) + (result.responseTime * 0.3);
    } else {
      card.averageResponseTime = result.responseTime;
    }

    // Apply updates
    card.easeFactor = updates.easeFactor;
    card.interval = updates.interval;
    card.repetitionCount = updates.repetitionCount;
    card.nextReviewDate = updates.nextReviewDate;
    card.status = updates.status;
    card.lastReviewed = new Date();

    // Auto-adjust difficulty based on performance
    const retentionRate = 
      (card.correctCount / (card.correctCount + card.incorrectCount)) * 100;
    if (retentionRate > 90) {
      card.difficulty = 'easy';
    } else if (retentionRate < 60) {
      card.difficulty = 'hard';
    } else {
      card.difficulty = 'medium';
    }

    await card.save();

    // Log review history
    await ReviewHistory.create({
      userId: new mongoose.Types.ObjectId(userId),
      cardId: card._id,
      quality: result.quality,
      responseTime: result.responseTime,
      wasCorrect,
      easeFactor: updates.easeFactor,
      interval: updates.interval,
      repetitionCount: updates.repetitionCount,
      reviewType: result.reviewType || 'scheduled'
    });

    return card;
  }

  /**
   * Get review queue for a user
   */
  async getReviewQueue(
    userId: string,
    options: {
      limit?: number;
      hskLevel?: number;
      includeNew?: boolean;
    } = {}
  ): Promise<ReviewQueue> {
    const { limit = 50, hskLevel, includeNew = true } = options;
    const now = new Date();
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);
    
    const threeDaysFromNow = new Date(now);
    threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);

    const baseQuery: any = { userId: new mongoose.Types.ObjectId(userId) };
    if (hskLevel) {
      baseQuery.hskLevel = hskLevel;
    }

    // Cards due now (overdue + due within current hour)
    const dueNow = await VocabularyCard.find({
      ...baseQuery,
      nextReviewDate: { $lte: now }
    })
      .sort({ nextReviewDate: 1 })
      .limit(limit);

    // Cards due later today
    const dueToday = await VocabularyCard.find({
      ...baseQuery,
      nextReviewDate: { $gt: now, $lte: endOfDay }
    })
      .sort({ nextReviewDate: 1 })
      .limit(limit);

    // Cards due within 3 days
    const dueSoon = await VocabularyCard.find({
      ...baseQuery,
      nextReviewDate: { $gt: endOfDay, $lte: threeDaysFromNow }
    })
      .sort({ nextReviewDate: 1 })
      .limit(limit);

    // New cards (never reviewed)
    let newCards: IVocabularyCard[] = [];
    if (includeNew) {
      newCards = await VocabularyCard.find({
        ...baseQuery,
        status: 'new',
        repetitionCount: 0
      })
        .sort({ createdAt: 1 })
        .limit(Math.min(10, limit)); // Limit new cards per session
    }

    return {
      dueNow,
      dueToday,
      dueSoon,
      new: newCards
    };
  }

  /**
   * Get weak words that need extra practice
   */
  async getWeakWords(
    userId: string,
    options: { limit?: number; hskLevel?: number } = {}
  ): Promise<IVocabularyCard[]> {
    const { limit = 20, hskLevel } = options;

    const query: any = {
      userId: new mongoose.Types.ObjectId(userId),
      $expr: {
        $lt: [
          { $divide: ['$correctCount', { $add: ['$correctCount', '$incorrectCount', 1] }] },
          0.6 // Less than 60% retention
        ]
      }
    };

    if (hskLevel) {
      query.hskLevel = hskLevel;
    }

    return await VocabularyCard.find(query)
      .sort({ incorrectCount: -1, lastReviewed: 1 })
      .limit(limit);
  }

  /**
   * Get review statistics for a user
   */
  async getReviewStats(userId: string): Promise<{
    totalCards: number;
    dueToday: number;
    overdue: number;
    new: number;
    learning: number;
    review: number;
    mature: number;
    retentionRate: number;
    averageEaseFactor: number;
  }> {
    const userIdObj = new mongoose.Types.ObjectId(userId);
    const now = new Date();
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);

    const [
      totalCards,
      dueToday,
      overdue,
      statusCounts,
      performanceStats
    ] = await Promise.all([
      VocabularyCard.countDocuments({ userId: userIdObj }),
      VocabularyCard.countDocuments({
        userId: userIdObj,
        nextReviewDate: { $lte: endOfDay }
      }),
      VocabularyCard.countDocuments({
        userId: userIdObj,
        nextReviewDate: { $lt: now }
      }),
      VocabularyCard.aggregate([
        { $match: { userId: userIdObj } },
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
      VocabularyCard.aggregate([
        { $match: { userId: userIdObj } },
        {
          $group: {
            _id: null,
            totalCorrect: { $sum: '$correctCount' },
            totalIncorrect: { $sum: '$incorrectCount' },
            avgEaseFactor: { $avg: '$easeFactor' }
          }
        }
      ])
    ]);

    const statusMap: any = {
      new: 0,
      learning: 0,
      review: 0,
      mature: 0
    };
    statusCounts.forEach((item: any) => {
      statusMap[item._id] = item.count;
    });

    const perf = performanceStats[0] || {
      totalCorrect: 0,
      totalIncorrect: 0,
      avgEaseFactor: 2.5
    };

    const retentionRate =
      perf.totalCorrect + perf.totalIncorrect > 0
        ? (perf.totalCorrect / (perf.totalCorrect + perf.totalIncorrect)) * 100
        : 0;

    return {
      totalCards,
      dueToday,
      overdue,
      new: statusMap.new,
      learning: statusMap.learning,
      review: statusMap.review,
      mature: statusMap.mature,
      retentionRate: Math.round(retentionRate * 100) / 100,
      averageEaseFactor: Math.round(perf.avgEaseFactor * 100) / 100
    };
  }

  /**
   * Create vocabulary cards from lesson content
   */
  async createCardsFromLesson(
    userId: string,
    lessonId: string,
    words: Array<{
      word: string;
      pinyin: string;
      definition: string;
      exampleSentence?: string;
      hskLevel: number;
    }>
  ): Promise<IVocabularyCard[]> {
    const userIdObj = new mongoose.Types.ObjectId(userId);
    const lessonIdObj = new mongoose.Types.ObjectId(lessonId);

    const cards = [];
    for (const wordData of words) {
      // Check if card already exists
      const existingCard = await VocabularyCard.findOne({
        userId: userIdObj,
        word: wordData.word
      });

      if (!existingCard) {
        const card = await VocabularyCard.create({
          userId: userIdObj,
          lessonId: lessonIdObj,
          ...wordData,
          nextReviewDate: new Date() // Available immediately
        });
        cards.push(card);
      }
    }

    return cards;
  }

  /**
   * Reset a card (for re-learning)
   */
  async resetCard(userId: string, cardId: string): Promise<IVocabularyCard> {
    const card = await VocabularyCard.findOne({
      _id: cardId,
      userId: new mongoose.Types.ObjectId(userId)
    });

    if (!card) {
      throw new Error('Card not found');
    }

    card.easeFactor = 2.5;
    card.repetitionCount = 0;
    card.interval = 0;
    card.status = 'new';
    card.nextReviewDate = new Date();

    await card.save();
    return card;
  }
}

export default new SRSService();
