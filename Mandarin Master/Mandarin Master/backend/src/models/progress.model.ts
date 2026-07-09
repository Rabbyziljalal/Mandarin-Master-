import mongoose, { Schema, Document } from 'mongoose';

export interface IQuizResult {
  quizId: string;
  score: number;
  date: Date;
}

export interface IUserProgress extends Document {
  userId: mongoose.Types.ObjectId;
  hskLevel: number;
  lessonId?: mongoose.Types.ObjectId;
  lessonsCompleted: mongoose.Types.ObjectId[];
  quizHistory: IQuizResult[];
  xp: number;
  lastActiveAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserProgressSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  hskLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 6, // Updated to support HSK 1-6
    default: 1
  },
  lessonId: {
    type: Schema.Types.ObjectId,
    ref: 'Lesson'
  },
  lessonsCompleted: [{
    type: Schema.Types.ObjectId,
    ref: 'Lesson'
  }],
  quizHistory: [{
    quizId: { type: String, required: true },
    score: { type: Number, required: true },
    date: { type: Date, default: Date.now }
  }],
  xp: {
    type: Number,
    default: 0,
    min: 0
  },
  lastActiveAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Compound indexes for efficient queries
UserProgressSchema.index({ userId: 1, hskLevel: 1 });
UserProgressSchema.index({ userId: 1 }, { unique: true }); // One progress doc per user

export default mongoose.model<IUserProgress>('UserProgress', UserProgressSchema);
