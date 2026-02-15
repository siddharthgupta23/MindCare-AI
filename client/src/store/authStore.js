import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Configure axios defaults
axios.defaults.baseURL = API_URL;
axios.defaults.withCredentials = true;

const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            // Set auth header for axios
            setAuthHeader: (token) => {
                if (token) {
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                } else {
                    delete axios.defaults.headers.common['Authorization'];
                }
            },

            // Register user
            register: async (userData) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await axios.post('/auth/register', userData);
                    const { token, user } = response.data;

                    get().setAuthHeader(token);
                    set({
                        user,
                        token,
                        isAuthenticated: true,
                        isLoading: false,
                    });

                    return { success: true };
                } catch (error) {
                    const errorMessage = error.response?.data?.message || 'Registration failed';
                    set({ error: errorMessage, isLoading: false });
                    return { success: false, error: errorMessage };
                }
            },

            // Login user
            login: async (credentials) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await axios.post('/auth/login', credentials);
                    const { token, user } = response.data;

                    get().setAuthHeader(token);
                    set({
                        user,
                        token,
                        isAuthenticated: true,
                        isLoading: false,
                    });

                    return { success: true };
                } catch (error) {
                    const errorMessage = error.response?.data?.message || 'Login failed';
                    set({ error: errorMessage, isLoading: false });
                    return { success: false, error: errorMessage };
                }
            },

            // Logout user
            logout: () => {
                get().setAuthHeader(null);
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                    error: null,
                });
            },

            // Get current user
            getCurrentUser: async () => {
                const { token } = get();
                if (!token) return;

                try {
                    get().setAuthHeader(token);
                    const response = await axios.get('/auth/me');
                    set({ user: response.data.user });
                } catch (error) {
                    console.error('Get user error:', error);
                    get().logout();
                }
            },

            // Clear error
            clearError: () => set({ error: null }),
        }),
        {
            name: 'mindcare-auth',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);

// Initialize auth header on app load
const { token, setAuthHeader } = useAuthStore.getState();
if (token) {
    setAuthHeader(token);
}

export default useAuthStore;
