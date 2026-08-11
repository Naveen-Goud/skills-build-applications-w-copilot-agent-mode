import mongoose, { Schema } from 'mongoose';
const activitySchema = new Schema({
    studentName: { type: String, required: true },
    activityType: { type: String, required: true },
    durationMinutes: { type: Number, required: true },
    points: { type: Number, default: 0 },
    date: { type: Date, default: Date.now },
}, { timestamps: true });
const Activity = mongoose.models.Activity || mongoose.model('Activity', activitySchema);
export default Activity;
