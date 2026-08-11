import mongoose, { Schema } from 'mongoose';
const teamSchema = new Schema({
    name: { type: String, required: true, unique: true },
    coach: { type: String, required: true },
    points: { type: Number, default: 0 },
    members: [{ type: String }],
}, { timestamps: true });
const Team = mongoose.models.Team || mongoose.model('Team', teamSchema);
export default Team;
