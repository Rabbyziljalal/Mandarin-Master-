import mongoose, { Schema, Document } from 'mongoose';

/**
 * ReviewHistory Model - Tracks individual review attempts
 * Used for analytics, forgetting curve calculation, and performance trending
 */

export interface IReviewHistory extends Document {
  userId: mongoose.Types.ObjectId;
  cardId: mongoose.Types.ObjectId;
  reviewedAt: Date;
  
  // Review Performance
  quality: number; // 0-5 rating (SM-2 algorithm)
  responseTime: number; // Milliseconds
  wasCorrect: boolean;
  
  // SRS Snapshot (state at time of review)
  easeFactor: number;
  interval: number;
  repetitionCount: number;
  
  // Context
  reviewType: 'scheduled' | 'practice' | 'quiz' | 'manual';
  deviceType?: 'mobile' | 'tablet' | 'desktop';
  
  createdAt: Date;
}

const ReviewHistorySchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  cardId: {
    type: Schema.Types.ObjectId,
    ref: 'VocabularyCard',
    required: true,
    index: true
  },
  reviewedAt: {
    type: Date,
    required: true,
    default: Date.now,
    index: true
  },
  
  quality: {
    type: Number,
    required: true,
    min: 0,
    max: 5
  },
  responseTime: {
    type: Number,
    required: true,
    min: 0
  },
  wasCorrect: {
    type: Boolean,
    required: true
  },
  
  easeFactor: Number,
  interval: Number,
  repetitionCount: Number,
  
  reviewType: {
    type: String,
    enum: ['scheduled', 'practice', 'quiz', 'manual'],
    default: 'scheduled'
  },
  deviceType: {
    type: String,
    enum: ['mobile', 'tablet', 'desktop']
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Compound indexes for analytics queries
ReviewHistorySchema.index({ userId: 1, reviewedAt: -1 });
ReviewHistorySchema.index({ cardId: 1, reviewedAt: -1 });

// TTL index - keep review history for 2 years
ReviewHistorySchema.index({ createdAt: 1 }, { expireAfterSeconds: 63072000 }); // 730 days

export default mongoose.model<IReviewHistory>('ReviewHistory', ReviewHistorySchema);
