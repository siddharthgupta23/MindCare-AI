import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart3, TrendingUp, TrendingDown, AlertTriangle, Sparkles,
    Heart, Brain, Activity, Loader
} from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import axios from 'axios';
import useAuthStore from '../store/authStore';
import './Dashboard.scss';

// Navigation paths are defined in two places:
// 1. Route definitions (URL → component): App.jsx — e.g. <Route path="/dashboard" />, <Route path="/mood-tracker" />, <Route path="/assessment" />
// 2. Where we navigate: below — navigate('/mood-tracker'), navigate('/assessment'). Keep these in sync with App.jsx paths.

const Dashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const [moods, setMoods] = useState([]);
    const [stats, setStats] = useState(null);
    const [patterns, setPatterns] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [moodsRes, statsRes, patternsRes, recsRes] = await Promise.all([
                axios.get('/moods?days=30'),
                axios.get('/moods/stats'),
                axios.get('/moods/patterns'),
                axios.get('/moods/recommendations'),
            ]);

            setMoods(moodsRes.data.moods || []);
            setStats(statsRes.data.stats || {});
            setPatterns(patternsRes.data.patterns || []);
            setRecommendations(recsRes.data.recommendations || []);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <Loader className="w-12 h-12 animate-spin text-primary-400 mx-auto mb-4" />
                    <p className="text-white/70">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    const moodDistribution = stats?.moodDistribution || {};
    const pieData = Object.entries(moodDistribution).map(([mood, count]) => ({
        name: mood,
        value: count,
    }));

    const colors = {
        Happy: '#10b981',
        Calm: '#3b82f6',
        Neutral: '#f59e0b',
        Stressed: '#f97316',
        Anxious: '#ef4444',
        Sad: '#8b5cf6',
    };

    const last7Days = moods.slice(0, 7).reverse();
    const trendData = last7Days.map(m => ({
        date: new Date(m.createdAt).toLocaleDateString('en-US', { weekday: 'short' }),
        intensity: m.intensity || 5,
        mood: m.mood,
    }));

    const getPatternIcon = (type) => {
        switch (type) {
            case 'gradual_burnout': return <TrendingDown className="w-6 h-6 text-red-400" />;
            case 'weekend_recovery': return <TrendingUp className="w-6 h-6 text-green-400" />;
            case 'exam_stress_spike': return <AlertTriangle className="w-6 h-6 text-yellow-400" />;
            case 'chronic_anxiety': return <Activity className="w-6 h-6 text-orange-400" />;
            default: return <Brain className="w-6 h-6 text-purple-400" />;
        }
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'critical': return 'border-red-500/50 bg-red-500/10';
            case 'high': return 'border-orange-500/50 bg-orange-500/10';
            case 'moderate': return 'border-yellow-500/50 bg-yellow-500/10';
            default: return 'border-blue-500/50 bg-blue-500/10';
        }
    };

    return (
        <div className="dashboard-container container">
            <div className="dashboard-bg-orb dashboard-bg-orb-1" />
            <div className="dashboard-bg-orb dashboard-bg-orb-2" />

            <div className="dashboard-content">
                {/* Header */}
                <header className="dashboard-header">
                    <h1 className="welcome-title text-gradient">
                        Welcome back, {user?.name?.split(' ')[0]}! 👋
                    </h1>
                    <p className="subtitle">Here's your mental wellness overview</p>
                </header>

                {/* Quick Actions */}
                <div className="quick-actions">
                    <button
                        onClick={() => navigate('/mood-tracker')}
                        className="action-card glass-card"
                    >
                        <Heart className="action-icon primary" />
                        <h3 className="action-title">Log Your Mood</h3>
                        <p className="action-desc">How are you feeling today?</p>
                    </button>
                    <button
                        onClick={() => navigate('/assessment')}
                        className="action-card glass-card"
                    >
                        <Brain className="action-icon accent" />
                        <h3 className="action-title">Take Assessment</h3>
                        <p className="action-desc">Update your mental health check-up</p>
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card glass-card">
                        <div className="stat-header">
                            <h3 className="stat-label">Total Check-ins</h3>
                            <BarChart3 className="stat-icon primary" />
                        </div>
                        <p className="stat-value text-gradient">{stats?.totalEntries || 0}</p>
                    </div>

                    <div className="stat-card glass-card">
                        <div className="stat-header">
                            <h3 className="stat-label">Most Common</h3>
                            <Sparkles className="stat-icon yellow" />
                        </div>
                        <p className="stat-value text-gradient">{stats?.mostCommonMood || 'N/A'}</p>
                    </div>

                    <div className="stat-card glass-card">
                        <div className="stat-header">
                            <h3 className="stat-label">Avg Intensity</h3>
                            <Activity className="stat-icon accent" />
                        </div>
                        <p className="stat-value text-gradient">{stats?.averageIntensity || '0'}/10</p>
                    </div>
                </div>

                {/* AI Detected Patterns */}
                {patterns.length > 0 && (
                    <div className="ai-patterns">
                        <h2 className="section-title">🤖 AI-Detected Emotional Patterns</h2>
                        <div className="patterns-grid">
                            {patterns.map((pattern) => (
                                <div
                                    key={pattern._id}
                                    className={`pattern-card glass-card ${getSeverityColor(pattern.severity)}`}
                                >
                                    <div className="pattern-content">
                                        <div className="pattern-icon-wrapper">
                                            {getPatternIcon(pattern.patternType)}
                                        </div>
                                        <div className="pattern-info">
                                            <h3 className="pattern-title">{pattern.label}</h3>
                                            <p className="pattern-desc">{pattern.description}</p>
                                            <p className="pattern-insights">{pattern.insights}</p>
                                            {pattern.recommendations && (
                                                <div className="pattern-recs">
                                                    <p className="recs-title">Recommendations:</p>
                                                    <ul className="recs-list">
                                                        {pattern.recommendations.slice(0, 3).map((rec, i) => (
                                                            <li key={i}>{rec}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {/* AI Recommendations */}
                {recommendations.length > 0 && (
                    <div className="ai-recommendations">
                        <h2 className="section-title">💡 Personalized Recommendations</h2>
                        <div className="recommendations-grid">
                            {recommendations.map((rec, index) => (
                                <div
                                    key={index}
                                    className={`recommendation-card glass-card ${getSeverityColor(rec.severity)}`}
                                >
                                    <h3 className="rec-title">{rec.title}</h3>
                                    <p className="rec-desc">{rec.description}</p>

                                    <div className="rec-actions">
                                        <h4 className="actions-header">Recommended Actions:</h4>
                                        <ul className="actions-list">
                                            {rec.actions.map((action, i) => (
                                                <li key={i}>{action}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Helpful Resources links (name + url) are defined in backend: backend/utils/aiEngine.js → generateRecommendations() → each recommendation's resources array */}
                                    {rec.resources && rec.resources.length > 0 && (
                                        <div className="rec-resources">
                                            <h4 className="resources-header">Helpful Resources:</h4>
                                            <div className="resources-links">
                                                {rec.resources.map((res, i) => (
                                                    <a
                                                        key={i}
                                                        href={res.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="resource-link"
                                                    >
                                                        {res.name}
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Charts */}
                <div className="charts-grid">
                    {trendData.length > 0 && (
                        <div className="chart-card glass-card">
                            <h3 className="chart-header">Mood Intensity Trend</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <LineChart data={trendData}>
                                    <XAxis dataKey="date" stroke="#ffffff60" />
                                    <YAxis stroke="#ffffff60" domain={[0, 10]} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                    />
                                    <Line type="monotone" dataKey="intensity" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 5 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    )}

                    {pieData.length > 0 && (
                        <div className="chart-card glass-card">
                            <h3 className="chart-header">Mood Distribution</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={colors[entry.name] || '#8b5cf6'} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>

                {/* Empty State */}
                {moods.length === 0 && (
                    <div className="empty-state glass-card">
                        <Heart className="empty-icon" />
                        <h3 className="empty-title">Start Your Journey</h3>
                        <p className="empty-desc">Log your first mood to see insights and patterns</p>
                        <button onClick={() => navigate('/mood-tracker')} className="btn-primary">
                            Log Your Mood
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
