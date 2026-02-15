const express = require('express');
const router = express.Router();
const Mood = require('../models/Mood');
const EmotionalPattern = require('../models/EmotionalPattern');
const { protect } = require('../middleware/auth');
const AIEngine = require('../utils/aiEngine');

// @route   POST /api/moods
// @desc    Add a new mood entry
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { mood, intensity, note, triggers, activities, sleepQuality } = req.body;

        if (!mood) {
            return res.status(400).json({
                success: false,
                message: 'Mood is required',
            });
        }

        const moodEntry = await Mood.create({
            userId: req.user._id,
            mood,
            intensity: intensity || 5,
            note,
            triggers: triggers || [],
            activities: activities || [],
            sleepQuality,
        });

        // Trigger AI pattern detection (async, don't wait)
        AIEngine.detectPatterns(req.user._id).catch(err =>
            console.error('Pattern detection error:', err)
        );

        res.status(201).json({
            success: true,
            message: 'Mood logged successfully',
            mood: moodEntry,
        });
    } catch (error) {
        console.error('Add mood error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while logging mood',
        });
    }
});

// @route   GET /api/moods
// @desc    Get user's mood history
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const { days = 30 } = req.query;

        const startDate = new Date();
        startDate.setDate(startDate.getDate() - parseInt(days));

        const moods = await Mood.find({
            userId: req.user._id,
            createdAt: { $gte: startDate },
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            count: moods.length,
            moods,
        });
    } catch (error) {
        console.error('Get moods error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
});

// @route   GET /api/moods/stats
// @desc    Get mood statistics
// @access  Private
router.get('/stats', protect, async (req, res) => {
    try {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const moods = await Mood.find({
            userId: req.user._id,
            createdAt: { $gte: thirtyDaysAgo },
        });

        // Calculate statistics
        const moodCounts = {};
        let totalIntensity = 0;

        moods.forEach(m => {
            moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1;
            totalIntensity += m.intensity || 5;
        });

        const averageIntensity = moods.length > 0 ? totalIntensity / moods.length : 0;

        res.json({
            success: true,
            stats: {
                totalEntries: moods.length,
                moodDistribution: moodCounts,
                averageIntensity: averageIntensity.toFixed(1),
                mostCommonMood: Object.keys(moodCounts).reduce((a, b) =>
                    moodCounts[a] > moodCounts[b] ? a : b, 'Neutral'
                ),
            },
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
});

// @route   GET /api/moods/patterns
// @desc    Get detected emotional patterns
// @access  Private
router.get('/patterns', protect, async (req, res) => {
    try {
        const patterns = await EmotionalPattern.find({
            userId: req.user._id,
            isActive: true,
        }).sort({ detectedAt: -1 });

        res.json({
            success: true,
            count: patterns.length,
            patterns,
        });
    } catch (error) {
        console.error('Get patterns error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
});

// @route   GET /api/moods/recommendations
// @desc    Get personalized recommendations
// @access  Private
router.get('/recommendations', protect, async (req, res) => {
    try {
        const user = await require('../models/User').findById(req.user._id);
        const recommendations = await AIEngine.generateRecommendations(
            req.user._id,
            user.baselineScores
        );

        res.json({
            success: true,
            recommendations,
        });
    } catch (error) {
        console.error('Get recommendations error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
});

// @route   DELETE /api/moods
// @desc    Clear mood history
// @access  Private
router.delete('/', protect, async (req, res) => {
    try {
        await Mood.deleteMany({ userId: req.user._id });
        await EmotionalPattern.deleteMany({ userId: req.user._id });

        res.json({
            success: true,
            message: 'Mood history cleared successfully',
        });
    } catch (error) {
        console.error('Clear moods error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
});

module.exports = router;
