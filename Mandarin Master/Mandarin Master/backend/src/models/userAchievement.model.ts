import mongoose, { Schema, Document } from 'mongoose';

/**
 * UserAchievement Model - Tracks which achievements users have unlocked
 */

export interface IUserAchievement extends Document {
  userId: mongoose.Types.ObjectId;
  achievementId: mongoose.Types.ObjectId;
  unlockedAt: Date;
  progress?: number; // For progressive achievements (0-100%)
  notified: boolean; // Whether user has been shown the unlock notification
}

const UserAchievementSchema: Schema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  achievementId: {
    type: Schema.Types.ObjectId,
    ref: 'Achievement',
    required: true,
    index: true
  },
  unlockedAt: {
    type: Date,
    required: true,
    default: Date.now
  },
  progress: {
    type: Number,
    min: 0,
    max: 100
  },
  notified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

// Compound unique index - user can only unlock each achievement once
UserAchievementSchema.index({ userId: 1, achievementId: 1 }, { unique: true });

export default mongoose.model<IUserAchievement>('UserAchievement', UserAchievementSchema);
