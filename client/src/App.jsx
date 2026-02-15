import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import useAuthStore from './store/authStore';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Assessment from './pages/Assessment';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import MoodTracker from './pages/MoodTracker';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

import ScrollToTop from './components/ScrollToTop';
import Footer from './components/Footer';

function App() {
    const { isAuthenticated, getCurrentUser } = useAuthStore();

    useEffect(() => {
        // Load user data on app start if authenticated
        if (isAuthenticated) {
            getCurrentUser();
        }
    }, [isAuthenticated, getCurrentUser]);

    return (
        <Router>
            <div className="min-h-screen">
                <ScrollToTop />
                {isAuthenticated && <Navbar />}

                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Landing />} />
                    <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
                    <Route path="/signup" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Signup />} />

                    {/* Protected Routes */}
                    <Route
                        path="/assessment"
                        element={
                            <ProtectedRoute>
                                <Assessment />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/mood-tracker"
                        element={
                            <ProtectedRoute>
                                <MoodTracker />
                            </ProtectedRoute>
                        }
                    />

                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>

                <Footer />
            </div>
        </Router>
    );
}

export default App;
