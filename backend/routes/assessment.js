const express = require('express');
const router = express.Router();
const Assessment = require('../models/Assessment');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const AIEngine = require('../utils/aiEngine');

// @route   POST /api/assessment
// @desc    Submit mental health assessment
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { responses } = req.body;

        if (!responses) {
            return res.status(400).json({
                success: false,
                message: 'Assessment responses are required',
            });
        }

        // Create assessment
        const assessment = await Assessment.create({
            userId: req.user._id,
            responses,
        });

        // Update user's baseline scores and assessment status
        await User.findByIdAndUpdate(req.user._id, {
            'baselineScores.anxiety': assessment.scores.anxiety,
            'baselineScores.depression': assessment.scores.depression,
            'baselineScores.stress': assessment.scores.stress,
            hasCompletedAssessment: true,
        });

        // Generate AI recommendations
        const recommendations = await AIEngine.generateRecommendations(
            req.user._id,
            assessment.scores
        );

        // Generate initial pattern insight
        await AIEngine.generateInitialPattern(req.user._id, assessment.scores);

        res.status(201).json({
            success: true,
            message: 'Assessment submitted successfully',
            assessment: {
                scores: assessment.scores,
                severity: assessment.severity,
                createdAt: assessment.createdAt,
            },
            recommendations,
        });
    } catch (error) {
        console.error('Assessment submission error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during assessment submission',
        });
    }
});

// @route   GET /api/assessment/latest
// @desc    Get latest assessment
// @access  Private
router.get('/latest', protect, async (req, res) => {
    try {
        const assessment = await Assessment.findOne({ userId: req.user._id })
            .sort({ createdAt: -1 });

        if (!assessment) {
            return res.status(404).json({
                success: false,
                message: 'No assessment found',
            });
        }

        res.json({
            success: true,
            assessment: {
                scores: assessment.scores,
                severity: assessment.severity,
                createdAt: assessment.createdAt,
            },
        });
    } catch (error) {
        console.error('Get assessment error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
});

// @route   GET /api/assessment/history
// @desc    Get assessment history
// @access  Private
router.get('/history', protect, async (req, res) => {
    try {
        const assessments = await Assessment.find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .select('scores severity createdAt');

        res.json({
            success: true,
            count: assessments.length,
            assessments,
        });
    } catch (error) {
        console.error('Get assessment history error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error',
        });
    }
});

module.exports = router;
