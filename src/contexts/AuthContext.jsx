import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session
        const savedUser = localStorage.getItem('ai_os_user');
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                console.error('Failed to parse saved user', e);
                localStorage.removeItem('ai_os_user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // Simulated login for local storage
        const userData = {
            uid: 'local-user-' + Date.now(),
            email: email,
            displayName: email.split('@')[0],
        };
        setUser(userData);
        localStorage.setItem('ai_os_user', JSON.stringify(userData));
        return userData;
    };

    const signup = async (email, password) => {
        // Simulated signup
        const userData = {
            uid: 'local-user-' + Date.now(),
            email: email,
            displayName: email.split('@')[0],
        };
        setUser(userData);
        localStorage.setItem('ai_os_user', JSON.stringify(userData));
        return userData;
    };

    const loginWithGoogle = async () => {
        // Simulated Google login
        const userData = {
            uid: 'google-user-' + Date.now(),
            email: 'demo@gmail.com',
            displayName: 'Demo User',
        };
        setUser(userData);
        localStorage.setItem('ai_os_user', JSON.stringify(userData));
        return userData;
    };

    const logout = async () => {
        setUser(null);
        localStorage.removeItem('ai_os_user');
    };

    const resetPassword = async (email) => {
        console.log('Password reset requested for:', email);
        return true;
    };

    const value = {
        user,
        loading,
        login,
        signup,
        loginWithGoogle,
        logout,
        resetPassword
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
