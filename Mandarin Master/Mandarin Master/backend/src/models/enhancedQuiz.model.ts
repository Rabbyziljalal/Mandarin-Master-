import mongoose, { Schema, Document } from 'mongoose';

/**
 * Enhanced Quiz Model - Supports multiple question types
 */

export interface IQuizQuestion {
  questionType: 'multiple_choice' | 'fill_blank' | 'listen_select' | 'typing' | 'pronunciation';
  question: string;
  questionAudio?: string;
  
  // For multiple choice and listen_select
  options?: string[];
  correctAnswer: string | number;
  
  // For fill-in-blank
  blankPosition?: number;
  
  // Metadata
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  word?: string; // The vocabulary word being tested
  grammarPoint?: string;
}

export interface IQuiz extends Document {
  title: string;
  description: string;
  hskLevel: number;
  lessonId?: mongoose.Types.ObjectId;
  
  questions: IQuizQuestion[];
  
  // Quiz Settings
  timeLimit?: number; // Minutes
  passingScore: number; // Percentage
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  
  // Categorization
  quizType: 'lesson' | 'vocabulary' | 'grammar' | 'listening' | 'comprehensive';
  tags: string[];
  
  // Metadata
  totalPoints: number;
  averageScore?: number;
  attemptCount: number;
  
  isActive: boolean;
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const QuizQuestionSchema: Schema = new Schema({
  questionType: {
    type: String,
    enum: ['multiple_choice', 'fill_blank', 'listen_select', 'typing', 'pronunciation'],
    required: true
  },
  question: {
    type: String,
    required: true
  },
  questionAudio: String,
  options: [String],
  correctAnswer: Schema.Types.Mixed,
  blankPosition: Number,
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  points: {
    type: Number,
    required: true,
    default: 10
  },
  word: String,
  grammarPoint: String
}, { _id: false });

const QuizSchema: Schema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  hskLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 6,
    index: true
  },
  lessonId: {
    type: Schema.Types.ObjectId,
    ref: 'Lesson',
    index: true
  },
  
  questions: {
    type: [QuizQuestionSchema],
    required: true,
    validate: {
      validator: function(questions: IQuizQuestion[]) {
        return questions.length > 0;
      },
      message: 'Quiz must have at least one question'
    }
  },
  
  timeLimit: Number,
  passingScore: {
    type: Number,
    default: 70,
    min: 0,
    max: 100
  },
  randomizeQuestions: {
    type: Boolean,
    default: false
  },
  randomizeOptions: {
    type: Boolean,
    default: true
  },
  
  quizType: {
    type: String,
    enum: ['lesson', 'vocabulary', 'grammar', 'listening', 'comprehensive'],
    default: 'lesson'
  },
  tags: {
    type: [String],
    default: []
  },
  
  totalPoints: {
    type: Number,
    required: true
  },
  averageScore: Number,
  attemptCount: {
    type: Number,
    default: 0
  },
  
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Calculate total points before saving
QuizSchema.pre('save', function(next) {
  if (this.isModified('questions')) {
    this.totalPoints = this.questions.reduce((sum: number, q: any) => sum + q.points, 0);
  }
  next();
});

export default mongoose.model<IQuiz>('Quiz', QuizSchema);
