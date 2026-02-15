const Mood = require('../models/Mood');
const EmotionalPattern = require('../models/EmotionalPattern');

class AIEngine {
    // Detect emotional patterns from mood history
    static async detectPatterns(userId) {
        try {
            // Get mood history for the last 30 days
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

            const moods = await Mood.find({
                userId,
                createdAt: { $gte: thirtyDaysAgo },
            }).sort({ createdAt: 1 });

            if (moods.length < 3) {
                return []; // Not enough data for pattern detection
            }

            const patterns = [];

            // Convert moods to numerical values for analysis
            const moodValues = moods.map(m => ({
                value: this.moodToValue(m.mood),
                intensity: m.intensity || 5,
                date: m.createdAt,
                mood: m.mood,
            }));

            // Detect various patterns
            patterns.push(...await this.detectGradualBurnout(userId, moodValues));
            patterns.push(...await this.detectWeekendRecovery(userId, moodValues));
            patterns.push(...await this.detectStressSpike(userId, moodValues));
            patterns.push(...await this.detectChronicAnxiety(userId, moodValues));
            patterns.push(...await this.detectEmotionalVolatility(userId, moodValues));

            return patterns;
        } catch (error) {
            console.error('Pattern detection error:', error);
            return [];
        }
    }

    // Convert mood string to numerical value
    static moodToValue(mood) {
        const moodMap = {
            'Happy': 8,
            'Calm': 7,
            'Neutral': 5,
            'Stressed': 3,
            'Anxious': 2,
            'Sad': 2,
            'Overwhelmed': 1,
        };
        return moodMap[mood] || 5;
    }

    // Detect gradual burnout (declining mood over 7+ days)
    static async detectGradualBurnout(userId, moodValues) {
        if (moodValues.length < 7) return [];

        const recentMoods = moodValues.slice(-7);
        let decliningCount = 0;

        for (let i = 1; i < recentMoods.length; i++) {
            if (recentMoods[i].value <= recentMoods[i - 1].value) {
                decliningCount++;
            }
        }

        // If mood is declining for 5+ out of 7 days
        if (decliningCount >= 5 && recentMoods[recentMoods.length - 1].value <= 4) {
            const pattern = new EmotionalPattern({
                userId,
                patternType: 'gradual_burnout',
                label: 'Gradual Burnout',
                description: 'Your mood has been steadily declining over the past week, suggesting increasing stress or exhaustion.',
                severity: recentMoods[recentMoods.length - 1].value <= 2 ? 'high' : 'moderate',
                startDate: recentMoods[0].date,
                endDate: recentMoods[recentMoods.length - 1].date,
                duration: 7,
                moodData: recentMoods,
                insights: 'This pattern often indicates accumulated stress without adequate recovery time.',
                recommendations: this.getRecommendations('gradual_burnout', 'high'),
            });

            await pattern.save();
            return [pattern];
        }

        return [];
    }

    // Detect weekend recovery pattern
    static async detectWeekendRecovery(userId, moodValues) {
        if (moodValues.length < 14) return [];

        const patterns = [];
        let weekendImprovements = 0;

        for (let i = 0; i < moodValues.length; i++) {
            const dayOfWeek = new Date(moodValues[i].date).getDay();

            // Check if it's weekend (Saturday=6, Sunday=0)
            if (dayOfWeek === 6 || dayOfWeek === 0) {
                // Compare with previous weekday
                if (i > 0 && moodValues[i].value > moodValues[i - 1].value + 1) {
                    weekendImprovements++;
                }
            }
        }

        if (weekendImprovements >= 2) {
            const pattern = new EmotionalPattern({
                userId,
                patternType: 'weekend_recovery',
                label: 'Weekend Recovery',
                description: 'You consistently feel better on weekends, suggesting weekday stress that resolves with rest.',
                severity: 'low',
                startDate: moodValues[0].date,
                endDate: moodValues[moodValues.length - 1].date,
                duration: Math.ceil((moodValues[moodValues.length - 1].date - moodValues[0].date) / (1000 * 60 * 60 * 24)),
                moodData: moodValues,
                insights: 'This is a positive sign that rest helps you recover. Consider incorporating more breaks during the week.',
                recommendations: this.getRecommendations('weekend_recovery', 'low'),
            });

            await pattern.save();
            patterns.push(pattern);
        }

        return patterns;
    }

    // Detect exam/stress spike (sudden increase in stress with recovery)
    static async detectStressSpike(userId, moodValues) {
        if (moodValues.length < 5) return [];

        const patterns = [];

        for (let i = 2; i < moodValues.length - 2; i++) {
            const before = (moodValues[i - 2].value + moodValues[i - 1].value) / 2;
            const during = moodValues[i].value;
            const after = (moodValues[i + 1].value + moodValues[i + 2].value) / 2;

            // Spike: sudden drop then recovery
            if (before >= 6 && during <= 3 && after >= 5) {
                const pattern = new EmotionalPattern({
                    userId,
                    patternType: 'exam_stress_spike',
                    label: 'Exam Stress Spike',
                    description: 'A temporary spike in stress followed by recovery, typical of exam or deadline pressure.',
                    severity: during <= 2 ? 'moderate' : 'low',
                    startDate: moodValues[i - 1].date,
                    endDate: moodValues[i + 2].date,
                    duration: Math.ceil((moodValues[i + 2].date - moodValues[i - 1].date) / (1000 * 60 * 60 * 24)),
                    moodData: moodValues.slice(i - 2, i + 3),
                    insights: 'You handled this stressful period well and recovered quickly. This resilience is a strength.',
                    recommendations: this.getRecommendations('exam_stress_spike', 'low'),
                });

                await pattern.save();
                patterns.push(pattern);
            }
        }

        return patterns;
    }

    // Detect chronic anxiety (persistent anxious/stressed moods)
    static async detectChronicAnxiety(userId, moodValues) {
        if (moodValues.length < 10) return [];

        const recentMoods = moodValues.slice(-10);
        const anxiousDays = recentMoods.filter(m => m.mood === 'Anxious' || m.mood === 'Stressed').length;

        if (anxiousDays >= 7) {
            const pattern = new EmotionalPattern({
                userId,
                patternType: 'chronic_anxiety',
                label: 'Chronic Anxiety',
                description: 'You\'ve been experiencing persistent anxiety or stress for over a week.',
                severity: 'high',
                startDate: recentMoods[0].date,
                endDate: recentMoods[recentMoods.length - 1].date,
                duration: 10,
                moodData: recentMoods,
                insights: 'Prolonged anxiety can impact your well-being. Professional support may be beneficial.',
                recommendations: this.getRecommendations('chronic_anxiety', 'high'),
            });

            await pattern.save();
            return [pattern];
        }

        return [];
    }

    // Detect emotional volatility (rapid mood swings)
    static async detectEmotionalVolatility(userId, moodValues) {
        if (moodValues.length < 7) return [];

        const recentMoods = moodValues.slice(-7);
        let swings = 0;

        for (let i = 1; i < recentMoods.length; i++) {
            const change = Math.abs(recentMoods[i].value - recentMoods[i - 1].value);
            if (change >= 4) {
                swings++;
            }
        }

        if (swings >= 3) {
            const pattern = new EmotionalPattern({
                userId,
                patternType: 'emotional_volatility',
                label: 'Emotional Volatility',
                description: 'Your mood has been fluctuating significantly over the past week.',
                severity: 'moderate',
                startDate: recentMoods[0].date,
                endDate: recentMoods[recentMoods.length - 1].date,
                duration: 7,
                moodData: recentMoods,
                insights: 'Rapid mood changes can be exhausting. Identifying triggers may help stabilize your emotions.',
                recommendations: this.getRecommendations('emotional_volatility', 'moderate'),
            });

            await pattern.save();
            return [pattern];
        }

        return [];
    }

    // Get recommendations based on pattern and severity
    static getRecommendations(patternType, severity) {
        const recommendations = {
            gradual_burnout: {
                high: [
                    'Consider taking a mental health day to rest and recharge',
                    'Reach out to a counselor or trusted friend',
                    'Practice deep breathing exercises for 10 minutes daily',
                    'Reduce non-essential commitments this week',
                    'Contact mental health helpline: 9152987821',
                ],
                moderate: [
                    'Schedule regular breaks during study sessions',
                    'Try a 15-minute walk or light exercise daily',
                    'Practice the 5-4-3-2-1 grounding technique',
                    'Set boundaries around work/study time',
                ],
            },
            weekend_recovery: {
                low: [
                    'Try incorporating mini-breaks during weekdays',
                    'Practice a 5-minute relaxation technique daily',
                    'Maintain consistent sleep schedule',
                    'Identify what makes weekends restorative and do more of it',
                ],
            },
            exam_stress_spike: {
                low: [
                    'You handled this well! Note what helped you recover',
                    'Keep using your successful coping strategies',
                    'Plan ahead for future stressful periods',
                ],
                moderate: [
                    'Break large tasks into smaller, manageable steps',
                    'Use the Pomodoro technique (25 min work, 5 min break)',
                    'Practice progressive muscle relaxation',
                ],
            },
            chronic_anxiety: {
                high: [
                    'Strongly consider speaking with a mental health professional',
                    'Contact counseling services at your institution',
                    'Mental health helpline: 9152987821',
                    'Practice daily mindfulness or meditation',
                    'Limit caffeine and ensure 7-8 hours of sleep',
                ],
            },
            emotional_volatility: {
                moderate: [
                    'Keep a journal to identify mood triggers',
                    'Maintain regular sleep and meal schedules',
                    'Try mood tracking with notes about what happened',
                    'Consider talking to a counselor about emotional regulation',
                ],
            },
        };

        return recommendations[patternType]?.[severity] || [
            'Practice self-care activities you enjoy',
            'Maintain regular sleep schedule',
            'Stay connected with supportive friends',
        ];
    }

    // Generate personalized recommendations based on recent mood and assessment
    static async generateRecommendations(userId, assessmentScores) {
        const recommendations = [];

        // Get recent patterns
        const patterns = await EmotionalPattern.find({ userId, isActive: true })
            .sort({ detectedAt: -1 })
            .limit(3);

        // Add pattern-specific recommendations
        // Helpful Resources links shown on Dashboard — edit name/url here to change "Coping Strategies", "Mood Tracking Guide", etc.
        patterns.forEach(pattern => {
            recommendations.push({
                type: 'pattern',
                title: pattern.label,
                description: pattern.description,
                actions: pattern.recommendations,
                resources: [
                    { name: 'Coping Strategies', url: 'https://www.psychologytoday.com/intl/basics/resilience' },
                    { name: 'Mood Tracking Guide', url: 'https://www.healthline.com/health/mood-tracker' }
                ],
                severity: pattern.severity,
            });
        });

        // Add assessment-based recommendations
        if (assessmentScores) {
            if (assessmentScores.anxiety >= 5) {
                recommendations.push({
                    type: 'assessment',
                    title: 'Anxiety Support',
                    description: assessmentScores.anxiety >= 10
                        ? 'Your assessment indicates moderate to severe anxiety.'
                        : 'Your assessment indicates mild anxiety symptoms.',
                    actions: [
                        'Practice box breathing (4-4-4-4 technique)',
                        'Try the 5-4-3-2-1 grounding technique',
                        'Limit news and social media consumption',
                        'Consider speaking with a trusted friend or counselor',
                    ],
                    resources: [
                        { name: 'GAD-7 Information', url: 'https://www.mentalhealth.org.uk/explore-mental-health/a-z-topics/anxiety' },
                        { name: 'Breathing Exercises Guide', url: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/' }
                    ],
                    severity: assessmentScores.anxiety >= 10 ? 'high' : 'moderate',
                });
            }

            if (assessmentScores.depression >= 5) {
                recommendations.push({
                    type: 'assessment',
                    title: 'Depression Support',
                    description: assessmentScores.depression >= 10
                        ? 'Your assessment suggests you may be experiencing moderate to severe depression.'
                        : 'Your assessment suggests you may be experiencing mild depressive symptoms.',
                    actions: [
                        'Reach out to a mental health professional',
                        'Engage in light physical activity (walking, yoga)',
                        'Connect with supportive friends or family',
                        'Set small, achievable goals for each day',
                    ],
                    resources: [
                        { name: 'Depression Self-Help', url: 'https://www.mind.org.uk/information-support/types-of-mental-health-problems/depression/self-care/' },
                        { name: 'Mental Health Helpline', url: 'tel:9152987821' }
                    ],
                    severity: assessmentScores.depression >= 10 ? 'high' : 'moderate',
                });
            }

            if (assessmentScores.stress >= 8) {
                recommendations.push({
                    type: 'assessment',
                    title: 'Stress Management',
                    description: assessmentScores.stress >= 12
                        ? "You're experiencing high stress levels."
                        : "You're experiencing moderate stress levels.",
                    actions: [
                        'Prioritize tasks and delegate when possible',
                        'Practice time management techniques like Pomodoro',
                        'Try progressive muscle relaxation',
                        'Ensure 7-8 hours of sleep nightly',
                    ],
                    resources: [
                        { name: 'Stress Management Tips', url: 'https://www.helpguide.org/articles/stress-management/stress-management.htm' },
                        { name: 'Pomodoro Technique Guide', url: 'https://todoist.com/productivity-methods/pomodoro-technique' }
                    ],
                    severity: assessmentScores.stress >= 12 ? 'high' : 'moderate',
                });
            }
        }

        return recommendations;
    }
    // Generate an initial pattern based on assessment results
    static async generateInitialPattern(userId, scores) {
        try {
            // Check if user already has patterns
            const existing = await EmotionalPattern.findOne({ userId });
            if (existing) return;

            let label = 'Assessment Baseline';
            let description = 'Your initial mental health baseline based on your first assessment.';
            let severity = 'low';
            let type = 'steady_improvement'; // Defaulting to a positive start

            if (scores.depression >= 10 || scores.anxiety >= 10 || scores.stress >= 12) {
                severity = 'moderate';
                description = 'Your assessment shows some areas that may need attention. We will track these through your daily check-ins.';
            }

            const pattern = new EmotionalPattern({
                userId,
                patternType: 'steady_improvement',
                label,
                description,
                severity,
                startDate: new Date(),
                insights: 'This baseline will evolve as you log your daily moods. Consistent tracking helps our AI provide better insights.',
                recommendations: [
                    'Try to log your mood at least once a day',
                    'Explore the personalized recommendations below',
                    'Remember that this is just a starting point'
                ],
                isActive: true
            });

            await pattern.save();
            return pattern;
        } catch (error) {
            console.error('Generate initial pattern error:', error);
        }
    }
}

module.exports = AIEngine;
