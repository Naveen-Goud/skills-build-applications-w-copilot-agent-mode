import mongoose, { Schema } from 'mongoose';
const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    grade: { type: String, required: true },
    team: { type: String, required: true },
    fitnessLevel: { type: String, default: 'beginner' },
    dailyGoal: { type: Number, default: 30 },
    isActive: { type: Boolean, default: true },
}, { timestamps: true });
const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;
