import mongoose, { Schema, Document } from 'mongoose';

/**
 * SpeechEvaluation Model - Tracks pronunciation practice attempts
 */

export interface ISpeechEvaluation extends Document {
  userId: mongoose.Types.ObjectId;
  text: string; // The Chinese text that was supposed to be spoken
  pinyin: string;
  audioUrl: string; // URL to uploaded audio file
  
  // Evaluation Results
  overallScore: number; // 0-100
  accuracyScore: number; // Pronunciation accuracy
  fluencyScore: number; // Speaking fluency
  completenessScore: number; // Did they say everything?
  toneScore?: number; // Tone accuracy (if available)
  
  // Detailed Feedback
  wordScores?: Array<{
    word: string;
    score: number;
    feedback: string;
  }>;
  
  // Metadata
  evaluationProvider: 'deepseek' | 'google' | 'azure' | 'mock';
  duration: number; // Audio duration in seconds
  evaluatedAt: Date;
  lessonId?: mongoose.Types.ObjectId;
  hskLevel?: number;
  
  createdAt: Date;
}

const SpeechEvaluationSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  text: {
    type: String,
    required: true
  },
  pinyin: {
    type: String,
    required: true
  },
  audioUrl: {
    type: String,
    required: true
  },
  
  overallScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  accuracyScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  fluencyScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  completenessScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  toneScore: {
    type: Number,
    min: 0,
    max: 100
  },
  
  wordScores: [{
    word: String,
    score: Number,
    feedback: String
  }],
  
  evaluationProvider: {
    type: String,
    enum: ['deepseek', 'google', 'azure', 'mock'],
    default: 'mock'
  },
  duration: {
    type: Number,
    required: true,
    min: 0
  },
  evaluatedAt: {
    type: Date,
    default: Date.now
  },
  lessonId: {
    type: Schema.Types.ObjectId,
    ref: 'Lesson'
  },
  hskLevel: {
    type: Number,
    min: 1,
    max: 6
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Indexes for analytics
SpeechEvaluationSchema.index({ userId: 1, evaluatedAt: -1 });
SpeechEvaluationSchema.index({ userId: 1, hskLevel: 1 });

export default mongoose.model<ISpeechEvaluation>('SpeechEvaluation', SpeechEvaluationSchema);
