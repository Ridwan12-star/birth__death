import { createContext, useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');
        const hospitalName = localStorage.getItem('hospitalName');

        if (token) {
            setUser({ token, role, hospitalName });
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        try {
            const res = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            let data;
            try {
                data = await res.json();
            } catch (parseError) {
                return { 
                    success: false, 
                    error: `Server error: ${res.status} ${res.statusText}. Make sure the backend server is running.` 
                };
            }

            if (res.ok && data.token) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', data.role);
                if (data.hospitalName) {
                    localStorage.setItem('hospitalName', data.hospitalName);
                }
                setUser({ token: data.token, role: data.role, hospitalName: data.hospitalName });
                return { success: true };
            } else {
                return { success: false, error: data.error || 'Login failed. Please check your credentials.' };
            }
        } catch (err) {
            console.error('Login error:', err);
            return { 
                success: false, 
                error: 'Network error. Make sure the backend server is running on http://localhost:5001' 
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('hospitalName');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
