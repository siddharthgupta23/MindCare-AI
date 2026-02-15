import { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Calendar, Activity } from 'lucide-react';

const API_URL = 'http://localhost:5000';

const Dashboard = () => {
    const [moods, setMoods] = useState([]);
    const [stressLevel, setStressLevel] = useState('Low');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [moodsRes, analysisRes] = await Promise.all([
                axios.get(`${API_URL}/moods`),
                axios.get(`${API_URL}/analysis`),
            ]);
            setMoods(moodsRes.data);
            setStressLevel(analysisRes.data.level);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data:', error);
            setLoading(false);
        }
    };

    // Process data for charts
    const getMoodCounts = () => {
        const counts = {};
        moods.forEach((m) => {
            counts[m.mood] = (counts[m.mood] || 0) + 1;
        });
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    };

    const getRecentMoods = () => {
        return moods.slice(0, 7).reverse().map((m, i) => ({
            day: `Day ${i + 1}`,
            mood: m.mood,
            value: getMoodValue(m.mood),
        }));
    };

    const getMoodValue = (mood) => {
        const values = { Happy: 5, Calm: 4, Neutral: 3, Stressed: 2, Anxious: 1 };
        return values[mood] || 3;
    };

    const COLORS = {
        Happy: '#10b981',
        Calm: '#3b82f6',
        Neutral: '#f59e0b',
        Stressed: '#f97316',
        Anxious: '#ef4444',
    };

    const getStressColor = () => {
        if (stressLevel === 'High') return 'text-red-400';
        if (stressLevel === 'Medium') return 'text-yellow-400';
        return 'text-green-400';
    };

    if (loading) {
        return (
            <div className="container mx-auto px-6 py-20 text-center">
                <div className="animate-pulse text-2xl">Loading your insights...</div>
            </div>
        );
    }

    return (
        <section className="container mx-auto px-6 py-20">
            <div className="max-w-6xl mx-auto">
                <h1 className="section-title text-center mb-12">Your Wellness Dashboard</h1>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="glass-card p-6">
                        <div className="flex items-center gap-4">
                            <div className="bg-primary-500/20 p-3 rounded-lg">
                                <Calendar className="w-6 h-6 text-primary-300" />
                            </div>
                            <div>
                                <p className="text-white/60 text-sm">Total Check-ins</p>
                                <p className="text-3xl font-bold">{moods.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center gap-4">
                            <div className="bg-accent-500/20 p-3 rounded-lg">
                                <Activity className="w-6 h-6 text-accent-300" />
                            </div>
                            <div>
                                <p className="text-white/60 text-sm">Stress Level</p>
                                <p className={`text-3xl font-bold ${getStressColor()}`}>{stressLevel}</p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center gap-4">
                            <div className="bg-green-500/20 p-3 rounded-lg">
                                <TrendingUp className="w-6 h-6 text-green-300" />
                            </div>
                            <div>
                                <p className="text-white/60 text-sm">Streak</p>
                                <p className="text-3xl font-bold">{Math.min(moods.length, 7)} days</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {/* Mood Trend */}
                    <div className="glass-card p-6">
                        <h3 className="text-xl font-semibold mb-6">Mood Trend (Last 7 Days)</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={getRecentMoods()}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="day" stroke="rgba(255,255,255,0.6)" />
                                <YAxis stroke="rgba(255,255,255,0.6)" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(0,0,0,0.8)',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Mood Distribution */}
                    <div className="glass-card p-6">
                        <h3 className="text-xl font-semibold mb-6">Mood Distribution</h3>
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={getMoodCounts()}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {getMoodCounts().map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#8b5cf6'} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(0,0,0,0.8)',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        borderRadius: '8px',
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent History */}
                <div className="glass-card p-6">
                    <h3 className="text-xl font-semibold mb-6">Recent Check-ins</h3>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {moods.slice(0, 10).map((mood, index) => (
                            <div
                                key={mood._id || index}
                                className="bg-white/5 rounded-lg p-4 flex items-center justify-between hover:bg-white/10 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: COLORS[mood.mood] }}
                                    />
                                    <div>
                                        <p className="font-medium">{mood.mood}</p>
                                        {mood.note && <p className="text-sm text-white/60">{mood.note}</p>}
                                    </div>
                                </div>
                                <p className="text-sm text-white/50">
                                    {new Date(mood.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Dashboard;
