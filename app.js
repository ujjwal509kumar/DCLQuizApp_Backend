const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/database');
const Score = require('./models/Score');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
    res.json({ message: 'Quiz API is running!' });
});

// Get all scores for leaderboard
app.get('/api/scores', async (req, res) => {
    try {
        const scores = await Score.find({}).sort({ score: -1, createdAt: -1 });
        res.json(scores);
    } catch (error) {
        console.error('Error fetching scores:', error);
        res.status(500).json({ message: 'Error fetching scores' });
    }
});

// Save score
app.post('/api/scores', async (req, res) => {
    try {
        const { name, email, score, total, category, date, time } = req.body;

        const newScore = new Score({
            name,
            email,
            score,
            total,
            category,
            date,
            time
        });

        const savedScore = await newScore.save();
        console.log('Score saved:', savedScore);
        
        res.status(201).json({ message: 'Score saved successfully' });
    } catch (error) {
        console.error('Error saving score:', error);
        res.status(500).json({ message: 'Error saving score' });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;