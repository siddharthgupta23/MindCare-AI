const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    responses: {
        // PHQ-9 Depression Questions (0-3 scale each)
        littleInterest: { type: Number, min: 0, max: 3 },
        feelingDown: { type: Number, min: 0, max: 3 },
        sleepProblems: { type: Number, min: 0, max: 3 },
        feelingTired: { type: Number, min: 0, max: 3 },
        appetiteChanges: { type: Number, min: 0, max: 3 },
        feelingBad: { type: Number, min: 0, max: 3 },
        troubleConcentrating: { type: Number, min: 0, max: 3 },
        movingSlow: { type: Number, min: 0, max: 3 },
        thoughtsHurting: { type: Number, min: 0, max: 3 },

        // GAD-7 Anxiety Questions (0-3 scale each)
        feelingNervous: { type: Number, min: 0, max: 3 },
        cantStopWorrying: { type: Number, min: 0, max: 3 },
        worryingTooMuch: { type: Number, min: 0, max: 3 },
        troubleRelaxing: { type: Number, min: 0, max: 3 },
        restless: { type: Number, min: 0, max: 3 },
        easilyAnnoyed: { type: Number, min: 0, max: 3 },
        feelingAfraid: { type: Number, min: 0, max: 3 },

        // Stress Questions (0-4 scale each)
        overwhelmed: { type: Number, min: 0, max: 4 },
        academicPressure: { type: Number, min: 0, max: 4 },
        socialPressure: { type: Number, min: 0, max: 4 },
        familyExpectations: { type: Number, min: 0, max: 4 },
    },
    scores: {
        depression: { type: Number, default: 0 },
        anxiety: { type: Number, default: 0 },
        stress: { type: Number, default: 0 },
        overall: { type: Number, default: 0 },
    },
    severity: {
        depression: { type: String, enum: ['minimal', 'mild', 'moderate', 'severe'], default: 'minimal' },
        anxiety: { type: String, enum: ['minimal', 'mild', 'moderate', 'severe'], default: 'minimal' },
        stress: { type: String, enum: ['low', 'moderate', 'high', 'very_high'], default: 'low' },
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Calculate scores before saving
assessmentSchema.pre('save', function () {
    const r = this.responses;

    // Depression score (PHQ-9): 0-27
    this.scores.depression =
        (r.littleInterest || 0) +
        (r.feelingDown || 0) +
        (r.sleepProblems || 0) +
        (r.feelingTired || 0) +
        (r.appetiteChanges || 0) +
        (r.feelingBad || 0) +
        (r.troubleConcentrating || 0) +
        (r.movingSlow || 0) +
        (r.thoughtsHurting || 0);

    // Anxiety score (GAD-7): 0-21
    this.scores.anxiety =
        (r.feelingNervous || 0) +
        (r.cantStopWorrying || 0) +
        (r.worryingTooMuch || 0) +
        (r.troubleRelaxing || 0) +
        (r.restless || 0) +
        (r.easilyAnnoyed || 0) +
        (r.feelingAfraid || 0);

    // Stress score: 0-16
    this.scores.stress =
        (r.overwhelmed || 0) +
        (r.academicPressure || 0) +
        (r.socialPressure || 0) +
        (r.familyExpectations || 0);

    // Overall score
    this.scores.overall =
        this.scores.depression +
        this.scores.anxiety +
        this.scores.stress;

    // Severity
    if (this.scores.depression <= 4) this.severity.depression = 'minimal';
    else if (this.scores.depression <= 9) this.severity.depression = 'mild';
    else if (this.scores.depression <= 14) this.severity.depression = 'moderate';
    else this.severity.depression = 'severe';

    if (this.scores.anxiety <= 4) this.severity.anxiety = 'minimal';
    else if (this.scores.anxiety <= 9) this.severity.anxiety = 'mild';
    else if (this.scores.anxiety <= 14) this.severity.anxiety = 'moderate';
    else this.severity.anxiety = 'severe';

    if (this.scores.stress <= 4) this.severity.stress = 'low';
    else if (this.scores.stress <= 8) this.severity.stress = 'moderate';
    else if (this.scores.stress <= 12) this.severity.stress = 'high';
    else this.severity.stress = 'very_high';
});

module.exports = mongoose.model('Assessment', assessmentSchema);
