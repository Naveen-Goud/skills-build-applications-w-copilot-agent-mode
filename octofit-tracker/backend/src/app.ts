import express from 'express';
import healthRoutes from './routes/health.js';
import userRoutes from './routes/users.js';
import teamRoutes from './routes/teams.js';
import activityRoutes from './routes/activities.js';

const app = express();

app.use(express.json());
app.use('/api', healthRoutes);
app.use('/api/users', userRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/activities', activityRoutes);

export default app;
