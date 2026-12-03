// Express server: task API at /api/tasks + serves the built React app
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import './src/db.js';
import taskRoutes from './src/routes/tasks.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const buildPath = path.join(__dirname, '../client/build');

const app = express();

app.use(express.json());
app.use('/api/tasks', taskRoutes);
app.use(express.static(buildPath));

app.use((req, res) => res.sendFile(path.join(buildPath, 'index.html')));

const port = process.env.PORT || 5000;

app.listen(port, () => console.log(`🚀 Server listening on port ${port}`));
