import { Heart, Brain, Sparkles, ArrowRight } from 'lucide-react';

const Hero = () => {
    const features = [
        {
            icon: <Heart className="w-8 h-8" />,
            title: 'Daily Check-ins',
            description: 'Track your emotional patterns with simple, friendly prompts',
        },
        {
            icon: <Brain className="w-8 h-8" />,
            title: 'AI Insights',
            description: 'Get personalized suggestions based on your mood trends',
        },
        {
            icon: <Sparkles className="w-8 h-8" />,
            title: 'Safe & Private',
            description: 'Your data stays anonymous and secure, always',
        },
    ];

    const scrollToTracker = () => {
        document.getElementById('mood-tracker')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="container mx-auto px-6 py-20 md:py-32 relative overflow-hidden">
            {/* Animated Background Orbs */}
            <div className="absolute top-20 left-10 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl animate-float-delayed" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" />

            <div className="text-center max-w-5xl mx-auto relative z-10">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 glass-card px-6 py-3 mb-8">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-white/80">Supporting Delhi Students Since 2026</span>
                </div>

                {/* Main Heading */}
                <div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
                        Your Gentle{' '}
                        <span className="text-gradient block md:inline">
                            Mental Well-Being
                        </span>{' '}
                        Companion
                    </h1>
                    <p className="text-2xl md:text-3xl text-white/80 mb-6 font-light">
                        A student-centered approach to everyday mental well-being
                    </p>
                    <p className="text-lg md:text-xl text-white/60 mb-12 max-w-3xl mx-auto leading-relaxed">
                        MindCare AI helps you pause, reflect, and understand your emotional patterns
                        through short daily check-ins and gentle guidance. We're here before stress
                        becomes overwhelming.
                    </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center mb-24">
                    <button onClick={scrollToTracker} className="btn-primary group">
                        <span className="flex items-center gap-3">
                            Start Your Journey
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </button>
                    <button className="btn-secondary">
                        Learn More
                    </button>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="glass-card p-8 group">
                            <div className="bg-gradient-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
                            <p className="text-white/70 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="mt-24 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
                    {[
                        { number: '1000+', label: 'Students Helped' },
                        { number: '95%', label: 'Feel Better' },
                        { number: '24/7', label: 'Support Available' },
                    ].map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-gradient-static mb-2">
                                {stat.number}
                            </div>
                            <div className="text-sm md:text-base text-white/60">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
