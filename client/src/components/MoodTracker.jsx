import { useState, useEffect } from 'react';
import { Smile, Meh, Frown, Zap, Cloud, Send, Sparkles } from 'lucide-react';
import axios from 'axios';
import './MoodTracker.scss';

const API_URL = 'http://localhost:5000';

const MoodTrackerComponent = () => {
    const [selectedMood, setSelectedMood] = useState('');
    const [note, setNote] = useState('');
    const [message, setMessage] = useState('');
    const [suggestion, setSuggestion] = useState(null);
    const [quote, setQuote] = useState('');

    const moods = [
        { name: 'Happy', icon: <Smile className="w-10 h-10" />, emoji: '😊' },
        { name: 'Calm', icon: <Cloud className="w-10 h-10" />, emoji: '😌' },
        { name: 'Neutral', icon: <Meh className="w-10 h-10" />, emoji: '😐' },
        { name: 'Stressed', icon: <Zap className="w-10 h-10" />, emoji: '😰' },
        { name: 'Anxious', icon: <Frown className="w-10 h-10" />, emoji: '😟' },
    ];

    const quotes = [
        "Small steps every day 🌱",
        "Your mental health matters 💙",
        "Rest is productive 🧘",
        "You are doing your best 🌞",
        "Be kind to yourself today 💫",
        "Progress, not perfection ✨",
        "You are stronger than you think 💪",
        "Take it one breath at a time 🌸",
    ];

    useEffect(() => {
        setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
        fetchSuggestion();
    }, []);

    const fetchSuggestion = async () => {
        try {
            const response = await axios.get(`${API_URL}/suggestion`);
            setSuggestion(response.data);
        } catch (error) {
            console.error('Error fetching suggestion:', error);
        }
    };

    const handleSubmit = async () => {
        if (!selectedMood) {
            setMessage('Please select a mood first! 😊');
            setTimeout(() => setMessage(''), 3000);
            return;
        }

        try {
            const response = await axios.post(`${API_URL}/add-mood`, {
                mood: selectedMood,
                note: note,
            });
            setMessage(response.data.message);
            setSelectedMood('');
            setNote('');

            setTimeout(() => {
                fetchSuggestion();
            }, 500);

            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error saving mood. Please try again.');
            console.error('Error:', error);
        }
    };

    return (
        <section className="mood-tracker-container container">
            <div className="mood-tracker-content">
                {/* Quote */}
                <div className="mood-quote-wrapper">
                    <div className="quote-pill glass-card">
                        <Sparkles className="quote-icon" />
                        <p className="quote-text">{quote}</p>
                        <Sparkles className="quote-icon" />
                    </div>
                </div>

                {/* Main Card */}
                <div className="mood-tracker-card glass-card">
                    <h2 className="tracker-title">
                        How are you feeling today?
                    </h2>

                    {/* Mood Selection */}
                    <div className="mood-selection-grid">
                        {moods.map((mood) => (
                            <button
                                key={mood.name}
                                onClick={() => setSelectedMood(mood.name)}
                                className={`mood-btn glass-card ${selectedMood === mood.name ? 'selected' : ''}`}
                            >
                                <div className={`mood-icon-circle ${mood.name}`}>
                                    {mood.icon}
                                </div>
                                <p className="mood-name">{mood.name}</p>
                                <p className="mood-emoji">{mood.emoji}</p>
                            </button>
                        ))}
                    </div>

                    {/* Note Input */}
                    <div className="note-section">
                        <label className="note-label">
                            <span>💭</span> Add a note (optional)
                        </label>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="What's on your mind? Share your thoughts..."
                            className="input-field note-textarea"
                            rows="4"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        onClick={handleSubmit}
                        className="btn-primary save-mood-btn"
                    >
                        <Send className="w-5 h-5" />
                        <span>Save My Mood</span>
                    </button>

                    {/* Message */}
                    {message && (
                        <div className="success-msg">
                            <div className="msg-box glass-card">
                                <p>{message}</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* AI Suggestion Card */}
                {suggestion && (
                    <div className="ai-suggestion-card glass-card">
                        <h3 className="suggestion-header">
                            <span className="ai-bot-emoji">🤖</span>
                            <span className="text-gradient">AI Companion Says</span>
                        </h3>
                        <p className="suggestion-text">{suggestion.text}</p>
                        {suggestion.helpline && (
                            <div className="helpline-alert">
                                <p>
                                    <span>📞</span>
                                    <span>
                                        If you need support: <strong>9152987821</strong> (Mental Health Helpline)
                                    </span>
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

export default MoodTrackerComponent;
