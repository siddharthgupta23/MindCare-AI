const mongoose = require('mongoose');

const emotionalPatternSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    patternType: {
        type: String,
        enum: [
            'gradual_burnout',
            'weekend_recovery',
            'exam_stress_spike',
            'chronic_anxiety',
            'emotional_volatility',
            'steady_improvement',
            'seasonal_decline'
        ],
        required: true,
    },
    label: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    severity: {
        type: String,
        enum: ['low', 'moderate', 'high', 'critical'],
        default: 'moderate',
    },
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
    },
    duration: {
        type: Number, // in days
    },
    moodData: [{
        mood: String,
        value: Number,
        date: Date,
    }],
    insights: {
        type: String,
    },
    recommendations: [{
        type: String,
    }],
    isActive: {
        type: Boolean,
        default: true,
    },
    detectedAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('EmotionalPattern', emotionalPatternSchema);
