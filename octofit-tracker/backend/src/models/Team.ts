import mongoose, { Schema, type Document } from 'mongoose';

export interface ITeam extends Document {
  name: string;
  coach: string;
  points: number;
  members: string[];
}

const teamSchema = new Schema<ITeam>(
  {
    name: { type: String, required: true, unique: true },
    coach: { type: String, required: true },
    points: { type: Number, default: 0 },
    members: [{ type: String }],
  },
  { timestamps: true },
);

const Team = mongoose.models.Team || mongoose.model<ITeam>('Team', teamSchema);

export default Team;
