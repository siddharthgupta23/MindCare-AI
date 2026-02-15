import { useNavigate } from 'react-router-dom';
import { Brain, Heart, Sparkles, ArrowRight, Shield, TrendingUp } from 'lucide-react';
import './Landing.scss';

const Landing = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: <Heart className="w-8 h-8" />,
            title: 'Daily Check-ins',
            description: 'Track your emotional patterns with simple, friendly prompts',
        },
        {
            icon: <Brain className="w-8 h-8" />,
            title: 'AI Pattern Detection',
            description: 'Detect trends like burnout, recovery, and stress spikes',
        },
        {
            icon: <TrendingUp className="w-8 h-8" />,
            title: 'Personalized Insights',
            description: 'Get recommendations based on your unique emotional patterns',
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: 'Safe & Private',
            description: 'Your data stays anonymous and secure, always',
        },
    ];

    return (
        <div className="landing-container">
            {/* Background Orbs */}
            <div className="background-orb background-orb-1" />
            <div className="background-orb background-orb-2" />

            {/* Hero Section */}
            <section className="hero-section container">
                <div className="hero-content">
                    {/* Badge */}
                    <div className="hero-badge glass-card">
                        <div className="status-dot" />
                        <span className="badge-text">Supporting Students Since 2026</span>
                    </div>

                    {/* Main Heading */}
                    <div>
                        <h1 className="hero-title">
                            Your Gentle{' '}
                            <span className="text-gradient">
                                Mental Well-Being
                            </span>{' '}
                            Companion
                        </h1>
                        <p className="hero-subtitle">
                            AI-powered emotional pattern detection for students
                        </p>
                        <p className="hero-description">
                            MindCare AI helps you understand your emotional patterns through daily check-ins
                            and AI-driven insights. We detect trends like burnout, recovery, and stress spikes
                            before they become overwhelming.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="hero-actions">
                        <button onClick={() => navigate('/signup')} className="btn-primary">
                            <span>Get Started Free</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>
                        <button onClick={() => navigate('/login')} className="btn-secondary">
                            Login
                        </button>
                    </div>

                    {/* Features Grid */}
                    <div className="features-grid">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card glass-card">
                                <div className="feature-icon-wrapper">
                                    {feature.icon}
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* USP Section */}
                    <div className="usp-section glass-card">
                        <div className="usp-header">
                            <Sparkles className="w-8 h-8 text-yellow-300" />
                            <h2 className="usp-title text-gradient">Emotional Trend AI</h2>
                        </div>
                        <p className="usp-text">
                            No chatbot nonsense. No "I am an AI therapist". Instead:
                        </p>
                        <div className="usp-grid">
                            <div className="usp-card">
                                <h3 className="usp-card-title usp-card-title-primary">Pattern Detection</h3>
                                <p className="usp-card-description">Detects patterns across days, not just single moments</p>
                            </div>
                            <div className="usp-card">
                                <h3 className="usp-card-title usp-card-title-accent">Trend Labels</h3>
                                <p className="usp-card-description">"Gradual burnout", "Weekend recovery", "Exam stress spike"</p>
                            </div>
                            <div className="usp-card">
                                <h3 className="usp-card-title usp-card-title-purple">Smart Recommendations</h3>
                                <p className="usp-card-description">Personalized suggestions based on your unique patterns</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
