import mongoose, { Schema, Document } from 'mongoose';

/**
 * WritingAttempt Model - Tracks character writing practice
 */

export interface IWritingAttempt extends Document {
  userId: mongoose.Types.ObjectId;
  character: string; // Single Chinese character
  strokeData: Array<{
    strokeNumber: number;
    points: Array<{ x: number; y: number; timestamp: number }>;
    duration: number; // milliseconds
  }>;
  
  // Evaluation
  accuracyScore: number; // 0-100
  strokeOrderCorrect: boolean;
  strokeCountCorrect: boolean;
  shapeScore: number; // How well the shape matches
  speedScore: number; // Writing speed appropriateness
  
  // Detailed Feedback
  incorrectStrokes: number[];
  feedback: string;
  
  // Context
  hskLevel?: number;
  lessonId?: mongoose.Types.ObjectId;
  attemptNumber: number; // For this character
  
  createdAt: Date;
}

const WritingAttemptSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  character: {
    type: String,
    required: true,
    index: true
  },
  strokeData: [{
    strokeNumber: {
      type: Number,
      required: true
    },
    points: [{
      x: Number,
      y: Number,
      timestamp: Number
    }],
    duration: Number
  }],
  
  accuracyScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  strokeOrderCorrect: {
    type: Boolean,
    required: true
  },
  strokeCountCorrect: {
    type: Boolean,
    required: true
  },
  shapeScore: {
    type: Number,
    min: 0,
    max: 100
  },
  speedScore: {
    type: Number,
    min: 0,
    max: 100
  },
  
  incorrectStrokes: [Number],
  feedback: String,
  
  hskLevel: {
    type: Number,
    min: 1,
    max: 6
  },
  lessonId: {
    type: Schema.Types.ObjectId,
    ref: 'Lesson'
  },
  attemptNumber: {
    type: Number,
    default: 1
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Compound indexes
WritingAttemptSchema.index({ userId: 1, character: 1 });
WritingAttemptSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model<IWritingAttempt>('WritingAttempt', WritingAttemptSchema);
