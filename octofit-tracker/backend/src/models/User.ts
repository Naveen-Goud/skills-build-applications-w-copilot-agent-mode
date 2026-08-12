import mongoose, { Schema, type Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  grade: string;
  team: string;
  fitnessLevel: string;
  dailyGoal: number;
  isActive: boolean;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    grade: { type: String, required: true },
    team: { type: String, required: true },
    fitnessLevel: { type: String, default: 'beginner' },
    dailyGoal: { type: Number, default: 30 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const User = mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;
