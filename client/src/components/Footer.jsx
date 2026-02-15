import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.scss';

// Navigation URLs are explicitly set here and must match routes in App.jsx:
// path="/" (Landing), path="/dashboard", path="/assessment", path="/mood-tracker"

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-inner glass-card container">
                <div className="footer-grid">
                    {/* About */}
                    <div>
                        <h3 className="footer-column-title text-gradient">MindCare AI</h3>
                        <p className="footer-text">
                            A gentle mental well-being companion designed specifically for students.
                        </p>
                        <div className="footer-meta">
                            <Heart className="w-4 h-4 text-red-400" />
                            <span>Made with care for Delhi students</span>
                        </div>
                    </div>

                    {/* Quick Links — paths match App.jsx routes */}
                    <div>
                        <h3 className="footer-column-title">Quick Links</h3>
                        <ul className="footer-links-list">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/dashboard">Dashboard</Link></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#privacy">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="footer-column-title">Contact Us</h3>
                        <ul className="footer-contact-list">
                            <li>
                                <Mail className="w-4 h-4" />
                                <span>contact@mindcare.ai</span>
                            </li>
                            <li>
                                <Phone className="w-4 h-4" />
                                <span>+91 9152987821</span>
                            </li>
                            <li>
                                <MapPin className="w-4 h-4" />
                                <span>Delhi, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 MindCare AI. All rights reserved. | Mental Health Matters 💙</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
