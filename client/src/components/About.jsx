import { Target, Lightbulb, Users, Rocket } from 'lucide-react';

const About = () => {
    const sections = [
        {
            icon: <Target className="w-8 h-8" />,
            title: 'The Problem',
            content: 'Students experience emotional stress and mental fatigue daily, but lack a simple, safe way to understand their mental state early and receive supportive guidance before stress turns into burnout.',
        },
        {
            icon: <Lightbulb className="w-8 h-8" />,
            title: 'Our Solution',
            content: 'MindCare AI is a digital mental well-being companion that helps students pause, reflect, and understand their emotional patterns through short daily check-ins and gentle guidance.',
        },
        {
            icon: <Users className="w-8 h-8" />,
            title: 'Who We Serve',
            content: 'School and college students (16-25 years) in Delhi who juggle academics, career pressure, family expectations, and constant digital exposure.',
        },
        {
            icon: <Rocket className="w-8 h-8" />,
            title: 'Our Impact',
            content: 'Early recognition of emotional stress, reduced burnout, improved emotional habits, and normalization of mental well-being conversations in student communities.',
        },
    ];

    const principles = [
        'Support should feel friendly, not clinical',
        'Focus on awareness and habits, not diagnosis',
        'Encourage small daily actions',
        'Respect privacy and anonymity',
        'Use language students naturally relate to',
    ];

    return (
        <section className="container mx-auto px-6 py-20">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="section-title mb-6">About MindCare AI</h1>
                    <p className="text-xl text-white/80 max-w-3xl mx-auto">
                        A student-centered approach to everyday mental well-being for Delhi
                    </p>
                </div>

                {/* Main Sections */}
                <div className="grid md:grid-cols-2 gap-6 mb-16">
                    {sections.map((section, index) => (
                        <div
                            key={index}
                            className="glass-card p-8"
                        >
                            <div className="bg-gradient-to-r from-primary-500 to-accent-500 w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                                {section.icon}
                            </div>
                            <h3 className="text-2xl font-semibold mb-4">{section.title}</h3>
                            <p className="text-white/70 leading-relaxed">{section.content}</p>
                        </div>
                    ))}
                </div>

                {/* Design Principles */}
                <div className="glass-card p-8 mb-16">
                    <h2 className="text-3xl font-bold mb-6 text-center">Our Design Principles</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {principles.map((principle, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 bg-white/5 rounded-lg p-4"
                            >
                                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-400 to-accent-400" />
                                <p className="text-white/90">{principle}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How It Works */}
                <div className="glass-card p-8">
                    <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
                    <div className="space-y-6">
                        {[
                            'Students check in daily using simple mood questions or emojis',
                            'The system tracks emotional patterns over time',
                            'AI identifies early signs of stress or emotional overload',
                            'Based on trends, students receive personalized suggestions (breathing exercises, study-break reminders, sleep tips)',
                            'When stress indicators rise, trusted helplines and resources are suggested',
                        ].map((step, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-4"
                            >
                                <div className="bg-gradient-to-r from-primary-500 to-accent-500 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                                    {index + 1}
                                </div>
                                <p className="text-lg text-white/90 pt-1">{step}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Future Vision */}
                <div className="mt-16 text-center glass-card p-8">
                    <h2 className="text-3xl font-bold mb-6">Future Direction</h2>
                    <div className="grid md:grid-cols-2 gap-4 text-left">
                        {[
                            'Integration with campus counseling services',
                            'Multilingual support (Hindi and regional languages)',
                            'Group-level wellness insights with privacy protection',
                            'Expansion to parents and educators',
                        ].map((item, index) => (
                            <div key={index} className="flex items-center gap-3 bg-white/5 rounded-lg p-4">
                                <span className="text-2xl">🚀</span>
                                <p className="text-white/90">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section >
    );
};

export default About;
