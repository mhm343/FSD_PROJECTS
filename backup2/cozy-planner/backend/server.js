const express = require('express');
const cors = require('cors');

const { connectDB } = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const noteRoutes = require('./routes/noteRoutes');
const habitRoutes = require('./routes/habitRoutes');
const waterRoutes = require('./routes/waterRoutes');
const moodRoutes = require('./routes/moodRoutes');
const readingRoutes = require('./routes/readingRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Connect DB (best-effort for skeleton)
connectDB();

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/water', waterRoutes);
app.use('/api/moods', moodRoutes);
app.use('/api/readings', readingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`cozy-planner backend listening on port ${PORT}`);
});