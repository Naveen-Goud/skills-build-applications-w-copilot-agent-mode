import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health.js';
import userRoutes from './routes/users.js';
import teamRoutes from './routes/teams.js';
import activityRoutes from './routes/activities.js';
const app = express();
app.use(cors({
    origin: true,
    credentials: true,
}));
app.use(express.json());
app.use('/api', healthRoutes);
app.use('/api/users', userRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/activities', activityRoutes);
app.get('/api/leaderboard', async (_req, res) => {
    try {
        const activities = await (await import('./models/Activity.js')).default.find().sort({ date: -1 });
        const totals = activities.reduce((acc, activity) => {
            const key = activity.studentName || 'Unknown';
            acc[key] = (acc[key] || 0) + (activity.points || 0);
            return acc;
        }, {});
        const leaderboard = Object.entries(totals)
            .map(([name, points]) => ({ name, points }))
            .sort((a, b) => Number(b.points) - Number(a.points));
        res.json(leaderboard);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to load leaderboard', error });
    }
});
app.get('/api/workouts', async (_req, res) => {
    try {
        const { seedWorkouts } = await import('./data/seedData.js');
        res.json(seedWorkouts);
    }
    catch (error) {
        res.status(500).json({ message: 'Failed to load workouts', error });
    }
});
export default app;
