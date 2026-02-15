const mongoose = require('mongoose');

const moodSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    mood: {
        type: String,
        required: true,
        enum: ['Happy', 'Calm', 'Neutral', 'Stressed', 'Anxious', 'Sad', 'Overwhelmed'],
    },
    intensity: {
        type: Number,
        min: 1,
        max: 10,
        default: 5,
    },
    note: {
        type: String,
        required: false,
    },
    triggers: [{
        type: String,
    }],
    activities: [{
        type: String,
    }],
    sleepQuality: {
        type: Number,
        min: 1,
        max: 5,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
});

module.exports = mongoose.model('Mood', moodSchema);
