import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, signup, loginWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password);
            }
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);

        try {
            await loginWithGoogle();
            navigate('/dashboard');
        } catch (err) {
            setError('Local demo sign-in failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-split">
                <div className="login-left">
                    <div className="login-content">
                        <div className="login-header-new animate-up" style={{ animationDelay: '0.1s' }}>
                            <div className="logo-container-new">
                                <img src="/assets/logo/logo.png" alt="Task Pilot" className="logo-image-new" />
                            </div>
                            <h1>Welcome back</h1>
                            <p className="text-secondary">Please enter your details to sign in.</p>
                        </div>

                        {error && (
                            <div className="error-message animate-up">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="login-form-new animate-up" style={{ animationDelay: '0.2s' }}>
                            <div className="form-group-new">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    className="input-new"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group-new">
                                <label htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    className="input-new"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button type="button" className="forgot-password">Forgot password?</button>
                            </div>

                            <button
                                type="submit"
                                className="btn-new btn-primary-new"
                                disabled={loading}
                            >
                                {loading ? 'Signing in...' : 'Login'}
                            </button>
                        </form>

                        <div className="social-logins animate-up" style={{ animationDelay: '0.3s' }}>
                            <button
                                onClick={() => { }}
                                className="btn-social"
                                disabled={loading}
                            >
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 0a10 10 0 00-2.3 19.7v-7H5.2V10h2.5V8.1A3.5 3.5 0 0111.4 4.3l2.8.1v2.7h-2.1c-.8 0-1.2.5-1.2 1.2v1.7h3.2l-.5 2.7H11v7A10 10 0 0010 0z" fill="currentColor" />
                                </svg>
                                Log in with Apple (Mock)
                            </button>

                            <button
                                onClick={handleGoogleLogin}
                                className="btn-social"
                                disabled={loading}
                            >
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M19.6 10.227c0-.709-.064-1.39-.182-2.045H10v3.868h5.382a4.6 4.6 0 01-1.996 3.018v2.51h3.232c1.891-1.742 2.982-4.305 2.982-7.35z" fill="#4285F4" />
                                    <path d="M10 20c2.7 0 4.964-.895 6.618-2.423l-3.232-2.509c-.895.6-2.04.955-3.386.955-2.605 0-4.81-1.76-5.595-4.123H1.064v2.59A9.996 9.996 0 0010 20z" fill="#34A853" />
                                    <path d="M4.405 11.9c-.2-.6-.314-1.24-.314-1.9 0-.66.114-1.3.314-1.9V5.51H1.064A9.996 9.996 0 000 10c0 1.614.386 3.14 1.064 4.49l3.34-2.59z" fill="#FBBC05" />
                                    <path d="M10 3.977c1.468 0 2.786.505 3.823 1.496l2.868-2.868C14.959.99 12.695 0 10 0 6.09 0 2.71 2.24 1.064 5.51l3.34 2.59C5.19 5.736 7.395 3.977 10 3.977z" fill="#EA4335" />
                                </svg>
                                Log in with Google (Mock)
                            </button>
                        </div>

                        <div className="login-footer-new animate-up" style={{ animationDelay: '0.4s' }}>
                            <p className="text-secondary">
                                {isLogin ? "Don't have an account? " : "Already have an account? "}
                                <button
                                    type="button"
                                    onClick={() => setIsLogin(!isLogin)}
                                    className="toggle-mode-new"
                                >
                                    {isLogin ? "Sign up for free" : "Sign in"}
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="login-right">
                    <div className="artwork-overlay fade-in" style={{ animationDelay: '0.5s' }}>
                        <div className="artwork-text animate-up" style={{ animationDelay: '0.7s' }}>
                            <h3>Task Pilot</h3>
                            <p>Intelligent life management at your fingertips.</p>
                        </div>
                    </div>
                    <div className="artwork-canvas"></div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
