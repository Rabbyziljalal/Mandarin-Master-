import mongoose, { Schema, Document } from 'mongoose';

/**
 * VocabularyCard Model - Core SRS System
 * Tracks individual vocabulary items for spaced repetition learning
 */

export interface IVocabularyCard extends Document {
  userId: mongoose.Types.ObjectId;
  word: string;
  pinyin: string;
  definition: string;
  exampleSentence?: string;
  hskLevel: number;
  lessonId?: mongoose.Types.ObjectId;
  
  // SRS Algorithm Fields (SM-2 based)
  easeFactor: number; // Default: 2.5, minimum: 1.3
  repetitionCount: number; // Number of successful reviews
  interval: number; // Days until next review
  lastReviewed?: Date;
  nextReviewDate: Date;
  
  // Performance Tracking
  correctCount: number;
  incorrectCount: number;
  lapseCount: number; // Times card was forgotten after being learned
  averageResponseTime?: number; // In milliseconds
  
  // Card State
  status: 'new' | 'learning' | 'review' | 'mature' | 'lapsed';
  difficulty: 'easy' | 'medium' | 'hard';
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];
  notes?: string;
}

const VocabularyCardSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  word: {
    type: String,
    required: true,
    index: true
  },
  pinyin: {
    type: String,
    required: true
  },
  definition: {
    type: String,
    required: true
  },
  exampleSentence: String,
  hskLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 6,
    index: true
  },
  lessonId: {
    type: Schema.Types.ObjectId,
    ref: 'Lesson'
  },
  
  // SRS Fields
  easeFactor: {
    type: Number,
    default: 2.5,
    min: 1.3
  },
  repetitionCount: {
    type: Number,
    default: 0,
    min: 0
  },
  interval: {
    type: Number,
    default: 0,
    min: 0
  },
  lastReviewed: Date,
  nextReviewDate: {
    type: Date,
    required: true,
    default: Date.now,
    index: true
  },
  
  // Performance
  correctCount: {
    type: Number,
    default: 0
  },
  incorrectCount: {
    type: Number,
    default: 0
  },
  lapseCount: {
    type: Number,
    default: 0
  },
  averageResponseTime: Number,
  
  // State
  status: {
    type: String,
    enum: ['new', 'learning', 'review', 'mature', 'lapsed'],
    default: 'new',
    index: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  
  tags: [String],
  notes: String
}, {
  timestamps: true
});

// Compound indexes for efficient queries
VocabularyCardSchema.index({ userId: 1, nextReviewDate: 1 });
VocabularyCardSchema.index({ userId: 1, status: 1 });
VocabularyCardSchema.index({ userId: 1, hskLevel: 1 });
VocabularyCardSchema.index({ userId: 1, word: 1 }, { unique: true });

// Virtual for retention rate
VocabularyCardSchema.virtual('retentionRate').get(function(this: IVocabularyCard) {
  const total = this.correctCount + this.incorrectCount;
  return total > 0 ? (this.correctCount / total) * 100 : 0;
});

export default mongoose.model<IVocabularyCard>('VocabularyCard', VocabularyCardSchema);
