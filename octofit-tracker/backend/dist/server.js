import mongoose from 'mongoose';
import app from './app.js';
import { PORT, MONGODB_URI } from './config/api.js';
async function startServer() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server listening on http://localhost:${PORT}`);
            console.log(`API base URL: ${process.env.CODESPACE_NAME ? `https://${process.env.CODESPACE_NAME}-8000.app.github.dev` : 'http://localhost:8000'}`);
        });
    }
    catch (error) {
        console.error('Failed to connect to MongoDB', error);
        process.exit(1);
    }
}
startServer();
