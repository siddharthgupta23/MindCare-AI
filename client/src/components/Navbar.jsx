import { Brain, Menu, X, BarChart3, Heart, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import './Navbar.scss';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuthStore();
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <BarChart3 className="w-4 h-4" /> },
        { name: 'Log Mood', path: '/mood-tracker', icon: <Heart className="w-4 h-4" /> },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar-inner glass-card">
                <div className="navbar-content">
                    {/* Logo */}
                    <div
                        className="nav-logo"
                        onClick={() => navigate('/dashboard')}
                    >
                        <div className="logo-icon">
                            <Brain className="w-7 h-7" />
                        </div>
                        <div className="logo-text">
                            <span className="brand-name text-gradient">MindCare AI</span>
                            <div className="brand-tagline">Mental Well-Being Companion</div>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="nav-links">
                        {navItems.map((item) => (
                            <button
                                key={item.path}
                                onClick={() => navigate(item.path)}
                                className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                            >
                                {item.icon}
                                {item.name}
                            </button>
                        ))}

                        {/* User Menu */}
                        <div className="user-menu">
                            <div className="user-info">
                                <p className="user-name">{user?.name}</p>
                                <p className="user-email">{user?.email}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="logout-btn"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="mobile-nav">
                        {navItems.map((item) => (
                            <button
                                key={item.path}
                                onClick={() => {
                                    navigate(item.path);
                                    setIsOpen(false);
                                }}
                                className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                            >
                                {item.icon}
                                {item.name}
                            </button>
                        ))}

                        {/* Mobile User Info */}
                        <div className="mobile-user-info">
                            <div className="info-pill">
                                <p className="user-name">{user?.name}</p>
                                <p className="user-email">{user?.email}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="logout-btn"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
