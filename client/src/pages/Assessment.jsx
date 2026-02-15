import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, ArrowRight, ArrowLeft, CheckCircle, Loader } from 'lucide-react';
import axios from 'axios';
import useAuthStore from '../store/authStore';
import './Assessment.scss';

const Assessment = () => {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const [currentStep, setCurrentStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [responses, setResponses] = useState({});

    const questions = [
        {
            category: 'Depression Assessment',
            items: [
                { key: 'littleInterest', text: 'Little interest or pleasure in doing things' },
                { key: 'feelingDown', text: 'Feeling down, depressed, or hopeless' },
                { key: 'sleepProblems', text: 'Trouble falling or staying asleep, or sleeping too much' },
                { key: 'feelingTired', text: 'Feeling tired or having little energy' },
                { key: 'appetiteChanges', text: 'Poor appetite or overeating' },
                { key: 'feelingBad', text: 'Feeling bad about yourself or that you are a failure' },
                { key: 'troubleConcentrating', text: 'Trouble concentrating on things' },
                { key: 'movingSlow', text: 'Moving or speaking slowly, or being fidgety/restless' },
                { key: 'thoughtsHurting', text: 'Thoughts that you would be better off dead or hurting yourself' },
            ],
            scale: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
        },
        {
            category: 'Anxiety Assessment',
            items: [
                { key: 'feelingNervous', text: 'Feeling nervous, anxious, or on edge' },
                { key: 'cantStopWorrying', text: 'Not being able to stop or control worrying' },
                { key: 'worryingTooMuch', text: 'Worrying too much about different things' },
                { key: 'troubleRelaxing', text: 'Trouble relaxing' },
                { key: 'restless', text: 'Being so restless that it is hard to sit still' },
                { key: 'easilyAnnoyed', text: 'Becoming easily annoyed or irritable' },
                { key: 'feelingAfraid', text: 'Feeling afraid, as if something awful might happen' },
            ],
            scale: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
        },
        {
            category: 'Stress Assessment',
            items: [
                { key: 'overwhelmed', text: 'Feeling overwhelmed by responsibilities' },
                { key: 'academicPressure', text: 'Experiencing academic pressure or workload stress' },
                { key: 'socialPressure', text: 'Feeling social pressure or relationship stress' },
                { key: 'familyExpectations', text: 'Stress from family expectations' },
            ],
            scale: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'],
        },
    ];

    const handleResponse = (key, value) => {
        setResponses({ ...responses, [key]: value });
    };

    const handleNext = () => {
        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            await axios.post('/assessment', { responses });
            navigate('/dashboard');
        } catch (error) {
            console.error('Assessment submission error:', error);
            alert('Error submitting assessment. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const currentQuestion = questions[currentStep];
    const progress = ((currentStep + 1) / questions.length) * 100;
    const isStepComplete = currentQuestion.items.every(item => responses[item.key] !== undefined);

    return (
        <div className="assessment-container container">
            <div className="assessment-bg-orb assessment-bg-orb-1" />
            <div className="assessment-bg-orb assessment-bg-orb-2" />

            <div className="assessment-content">
                {/* Header */}
                <header className="assessment-header">
                    <div className="assessment-icon-wrapper">
                        <ClipboardList className="w-12 h-12" />
                    </div>
                    <h1 className="assessment-title text-gradient">
                        Mental Health Assessment
                    </h1>
                    <p className="assessment-desc">
                        This brief assessment helps us understand your current well-being and provide personalized support.
                    </p>
                </header>

                {/* Progress Bar */}
                <div className="progress-section">
                    <div className="progress-info">
                        <span className="progress-label">Progress</span>
                        <span className="progress-count">
                            {currentStep + 1} of {questions.length}
                        </span>
                    </div>
                    <div className="progress-bar-bg">
                        <div
                            style={{ width: `${progress}%` }}
                            className="progress-bar-fill"
                        />
                    </div>
                </div>

                {/* Question Card */}
                <div key={currentStep} className="question-card glass-card">
                    <h2 className="category-title">{currentQuestion.category}</h2>
                    <p className="instruction">
                        Over the last 2 weeks, how often have you been bothered by the following?
                    </p>

                    <div className="questions-list">
                        {currentQuestion.items.map((item) => (
                            <div key={item.key} className="question-item">
                                <p className="question-text">{item.text}</p>
                                <div className="options-grid">
                                    {currentQuestion.scale.map((option, optionIndex) => (
                                        <button
                                            key={optionIndex}
                                            onClick={() => handleResponse(item.key, optionIndex)}
                                            className={`option-btn ${responses[item.key] === optionIndex ? 'selected' : ''}`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="nav-buttons">
                    <button
                        onClick={handlePrevious}
                        disabled={currentStep === 0}
                        className={`btn-secondary ${currentStep === 0 ? 'disabled' : ''}`}
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Previous</span>
                    </button>

                    {currentStep < questions.length - 1 ? (
                        <button
                            onClick={handleNext}
                            disabled={!isStepComplete}
                            className={`btn-primary ${!isStepComplete ? 'disabled' : ''}`}
                        >
                            <span>Next</span>
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={!isStepComplete || isSubmitting}
                            className={`btn-primary ${(!isStepComplete || isSubmitting) ? 'disabled' : ''}`}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader className="w-5 h-5 animate-spin" />
                                    <span>Submitting...</span>
                                </>
                            ) : (
                                <>
                                    <CheckCircle className="w-5 h-5" />
                                    <span>Complete</span>
                                </>
                            )}
                        </button>
                    )}
                </div>

                <div className="privacy-note">
                    🔒 Your responses are private and secure. This assessment is not a diagnosis.
                </div>
            </div>
        </div>
    );
};

export default Assessment;
