import mongoose, { Schema, Document } from 'mongoose';

/**
 * Streak Model - Tracks user daily learning streaks
 */

export interface IStreak extends Document {
  userId: mongoose.Types.ObjectId;
  currentStreak: number; // Days
  longestStreak: number; // Days
  lastActivityDate: Date;
  streakStartDate: Date;
  
  // Streak Protection
  freezesAvailable: number;
  freezesUsed: number;
  lastFreezeDate?: Date;
  
  // Daily Activity Tracking
  todayCompleted: boolean;
  activitiesCompletedToday: string[]; // ['lesson', 'quiz', 'review']
  
  // Historical Data
  totalActiveDays: number;
  weeklyStreak: number; // Days active this week
  monthlyStreak: number; // Days active this month
  
  createdAt: Date;
  updatedAt: Date;
}

const StreakSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
    index: true
  },
  currentStreak: {
    type: Number,
    default: 0,
    min: 0
  },
  longestStreak: {
    type: Number,
    default: 0,
    min: 0
  },
  lastActivityDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  streakStartDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  
  freezesAvailable: {
    type: Number,
    default: 2,
    min: 0
  },
  freezesUsed: {
    type: Number,
    default: 0,
    min: 0
  },
  lastFreezeDate: Date,
  
  todayCompleted: {
    type: Boolean,
    default: false
  },
  activitiesCompletedToday: {
    type: [String],
    default: []
  },
  
  totalActiveDays: {
    type: Number,
    default: 0,
    min: 0
  },
  weeklyStreak: {
    type: Number,
    default: 0,
    min: 0
  },
  monthlyStreak: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

export default mongoose.model<IStreak>('Streak', StreakSchema);
