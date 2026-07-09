import mongoose, { Schema, Document } from 'mongoose';

/**
 * Achievement Model - Gamification badges and milestones
 */

export interface IAchievement extends Document {
  key: string; // Unique identifier (e.g., 'first_lesson', 'streak_7')
  name: string;
  description: string;
  icon: string;
  category: 'milestone' | 'streak' | 'mastery' | 'speed' | 'consistency' | 'special';
  tier: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  xpReward: number;
  
  // Unlock criteria (stored as JSON for flexibility)
  criteria: {
    type: string; // 'lesson_count', 'streak_days', 'quiz_score', etc.
    threshold: number;
    hskLevel?: number;
  };
  
  isActive: boolean;
  createdAt: Date;
}

const AchievementSchema: Schema = new Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: '🏆'
  },
  category: {
    type: String,
    enum: ['milestone', 'streak', 'mastery', 'speed', 'consistency', 'special'],
    required: true
  },
  tier: {
    type: String,
    enum: ['bronze', 'silver', 'gold', 'platinum', 'diamond'],
    default: 'bronze'
  },
  xpReward: {
    type: Number,
    required: true,
    min: 0
  },
  criteria: {
    type: {
      type: String,
      required: true
    },
    threshold: {
      type: Number,
      required: true
    },
    hskLevel: Number
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

export default mongoose.model<IAchievement>('Achievement', AchievementSchema);
