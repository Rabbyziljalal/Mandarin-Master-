import mongoose, { Schema, Document } from 'mongoose';

/**
 * QuizAttempt Model - Tracks individual quiz attempts with detailed results
 */

export interface IQuizAnswer {
  questionIndex: number;
  userAnswer: string | number;
  correctAnswer: string | number;
  isCorrect: boolean;
  pointsEarned: number;
  timeSpent: number; // Seconds
}

export interface IQuizAttempt extends Document {
  userId: mongoose.Types.ObjectId;
  quizId: mongoose.Types.ObjectId;
  
  // Results
  answers: IQuizAnswer[];
  totalScore: number; // Percentage
  pointsEarned: number;
  totalPoints: number;
  passed: boolean;
  
  // Performance Metrics
  timeSpent: number; // Total seconds
  completionRate: number; // Percentage of questions answered
  accuracy: number; // Percentage correct
  
  // Analysis
  weakAreas: string[]; // Grammar points or word types user struggled with
  strongAreas: string[];
  
  // Context
  startedAt: Date;
  completedAt?: Date;
  status: 'in_progress' | 'completed' | 'abandoned';
  
  createdAt: Date;
}

const QuizAnswerSchema: Schema = new Schema({
  questionIndex: {
    type: Number,
    required: true
  },
  userAnswer: {
    type: Schema.Types.Mixed,
    required: true
  },
  correctAnswer: {
    type: Schema.Types.Mixed,
    required: true
  },
  isCorrect: {
    type: Boolean,
    required: true
  },
  pointsEarned: {
    type: Number,
    required: true
  },
  timeSpent: {
    type: Number,
    required: true
  }
}, { _id: false });

const QuizAttemptSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  quizId: {
    type: Schema.Types.ObjectId,
    ref: 'Quiz',
    required: true,
    index: true
  },
  
  answers: [QuizAnswerSchema],
  totalScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  pointsEarned: {
    type: Number,
    required: true
  },
  totalPoints: {
    type: Number,
    required: true
  },
  passed: {
    type: Boolean,
    required: true
  },
  
  timeSpent: {
    type: Number,
    required: true
  },
  completionRate: {
    type: Number,
    min: 0,
    max: 100
  },
  accuracy: {
    type: Number,
    min: 0,
    max: 100
  },
  
  weakAreas: [String],
  strongAreas: [String],
  
  startedAt: {
    type: Date,
    required: true,
    default: Date.now
  },
  completedAt: Date,
  status: {
    type: String,
    enum: ['in_progress', 'completed', 'abandoned'],
    default: 'in_progress'
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Indexes
QuizAttemptSchema.index({ userId: 1, quizId: 1, createdAt: -1 });
QuizAttemptSchema.index({ userId: 1, status: 1 });

export default mongoose.model<IQuizAttempt>('QuizAttempt', QuizAttemptSchema);
