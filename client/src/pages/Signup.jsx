import { useState } from 'react';
import { Mail, Lock, User, UserPlus, AlertCircle, Loader, School, Calendar } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import './Auth.scss';

const Signup = () => {
    const navigate = useNavigate();
    const { register, isLoading, error, clearError } = useAuthStore();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        age: '',
        institution: '',
    });

    const [passwordError, setPasswordError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        clearError();
        setPasswordError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setPasswordError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setPasswordError('Password must be at least 6 characters');
            return;
        }

        const result = await register({
            name: formData.name,
            email: formData.email,
            password: formData.password,
            age: formData.age ? parseInt(formData.age) : undefined,
            institution: formData.institution,
        });

        if (result.success) {
            navigate('/assessment');
        }
    };

    const getPasswordStrength = () => {
        const password = formData.password;
        if (password.length === 0) return { strength: 0, label: '', color: '', class: '' };
        if (password.length < 6) return { strength: 33, label: 'Weak', color: 'bg-red-500', class: 'weak' };
        if (password.length < 10) return { strength: 66, label: 'Medium', color: 'bg-yellow-500', class: 'medium' };
        return { strength: 100, label: 'Strong', color: 'bg-green-500', class: 'strong' };
    };

    const passwordStrength = getPasswordStrength();

    return (
        <div className="auth-container">
            {/* Background Orbs */}
            <div className="auth-bg-orb auth-bg-orb-1" />
            <div className="auth-bg-orb auth-bg-orb-2" />

            <div className="auth-card glass-card">
                {/* Logo */}
                <div className="auth-header">
                    <div className="auth-logo-wrapper">
                        <UserPlus />
                    </div>
                    <h1 className="auth-title text-gradient">Join MindCare AI</h1>
                    <p className="auth-subtitle">Start your mental wellness journey today</p>
                </div>

                {/* Error Message */}
                {(error || passwordError) && (
                    <div className="error-alert">
                        <AlertCircle className="w-5 h-5" />
                        <p>{error || passwordError}</p>
                    </div>
                )}

                {/* Signup Form */}
                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label className="form-label">Full Name *</label>
                        <div className="input-wrapper">
                            <User className="input-icon" />
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address *</label>
                        <div className="input-wrapper">
                            <Mail className="input-icon" />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div className="row">
                        <div className="form-group">
                            <label className="form-label">Age</label>
                            <div className="input-wrapper">
                                <Calendar className="input-icon" />
                                <input
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    min="13"
                                    max="100"
                                    className="input-field"
                                    placeholder="18"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Institution</label>
                            <div className="input-wrapper">
                                <School className="input-icon" />
                                <input
                                    type="text"
                                    name="institution"
                                    value={formData.institution}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="Delhi University"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password *</label>
                        <div className="input-wrapper">
                            <Lock className="input-icon" />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="••••••••"
                            />
                        </div>
                        {formData.password && (
                            <div className="password-strength">
                                <div className="strength-header">
                                    <span className="strength-label">Security level:</span>
                                    <span className={`strength-value ${passwordStrength.class}`}>
                                        {passwordStrength.label}
                                    </span>
                                </div>
                                <div className="strength-bar-bg">
                                    <div
                                        style={{ width: `${passwordStrength.strength}%` }}
                                        className={`strength-bar-fill ${passwordStrength.color}`}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Confirm Password *</label>
                        <div className="input-wrapper">
                            <Lock className="input-icon" />
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="input-field"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn-primary auth-submit-btn"
                    >
                        {isLoading ? (
                            <>
                                <Loader className="w-5 h-5 animate-spin" />
                                <span>Creating Account...</span>
                            </>
                        ) : (
                            <>
                                <UserPlus className="w-5 h-5" />
                                <span>Sign Up</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Already have an account?{' '}
                        <Link to="/login" className="auth-link">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
