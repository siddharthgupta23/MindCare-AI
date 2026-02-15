import { useState, useEffect } from 'react';
import { Smile, Meh, Frown, Zap, Cloud, Send, Sparkles, Plus, X } from 'lucide-react';
import axios from 'axios';
import useAuthStore from '../store/authStore';
import './MoodTracker.scss';

const MoodTracker = () => {
    const { user } = useAuthStore();
    const [selectedMood, setSelectedMood] = useState('');
    const [intensity, setIntensity] = useState(5);
    const [note, setNote] = useState('');
    const [triggers, setTriggers] = useState([]);
    const [triggerInput, setTriggerInput] = useState('');
    const [message, setMessage] = useState('');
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
    ];

    useEffect(() => {
        setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    }, []);

    const handleAddTrigger = () => {
        if (triggerInput.trim() && triggers.length < 5) {
            setTriggers([...triggers, triggerInput.trim()]);
            setTriggerInput('');
        }
    };

    const handleRemoveTrigger = (index) => {
        setTriggers(triggers.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        if (!selectedMood) {
            setMessage('Please select a mood first! 😊');
            setTimeout(() => setMessage(''), 3000);
            return;
        }

        try {
            await axios.post('/moods', {
                mood: selectedMood,
                intensity,
                note,
                triggers,
            });

            setMessage('Mood logged successfully! 🌟');
            setSelectedMood('');
            setIntensity(5);
            setNote('');
            setTriggers([]);

            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error saving mood. Please try again.');
            console.error('Error:', error);
        }
    };

    return (
        <section className="mood-tracker-container container">
            <div className="mood-bg-orb mood-bg-orb-1" />
            <div className="mood-bg-orb mood-bg-orb-2" />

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
                        How are you feeling today, {user?.name?.split(' ')[0]}?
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

                    {/* Intensity Slider */}
                    {selectedMood && (
                        <div className="intensity-selector">
                            <label className="intensity-label">
                                Intensity: {intensity}/10
                            </label>
                            <input
                                type="range"
                                min="1"
                                max="10"
                                value={intensity}
                                onChange={(e) => setIntensity(parseInt(e.target.value))}
                                className="intensity-slider"
                            />
                            <div className="intensity-hints">
                                <span>Mild</span>
                                <span>Intense</span>
                            </div>
                        </div>
                    )}

                    {/* Triggers */}
                    <div className="trigger-section">
                        <label className="trigger-label">
                            What triggered this feeling? (Optional)
                        </label>
                        <div className="trigger-input-group">
                            <input
                                type="text"
                                value={triggerInput}
                                onChange={(e) => setTriggerInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleAddTrigger()}
                                placeholder="e.g., exam, deadline, social event"
                                className="input-field"
                            />
                            <button
                                onClick={handleAddTrigger}
                                className="btn-secondary"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="trigger-tags">
                            {triggers.map((trigger, index) => (
                                <div
                                    key={index}
                                    className="trigger-tag glass-card"
                                >
                                    <span>{trigger}</span>
                                    <button className="remove-btn" onClick={() => handleRemoveTrigger(index)}>
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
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
            </div>
        </section>
    );
};

export default MoodTracker;
