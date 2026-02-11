import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-container">
            <nav className="landing-nav animate-down">
                <div className="landing-brand">
                    <img src="/assets/logo/logo.png" alt="Task Pilot" className="brand-logo" />
                </div>
                <div className="nav-links">
                    <button onClick={() => navigate('/login')} className="btn-signin">Sign In</button>
                    <button onClick={() => navigate('/login')} className="btn-get-started">Get Started</button>
                </div>
            </nav>

            <main className="landing-hero">
                <div className="hero-glow"></div>
                <div className="hero-content">
                    <h1 className="hero-title animate-up">
                        Your Personal <br />
                        <span className="text-glow">AI Task Pilot</span>
                    </h1>
                    <p className="hero-subtitle animate-up" style={{ animationDelay: '0.2s' }}>
                        Streamline your life with intelligence. Manage your wealth,
                        prioritize your focus, and nurture your well-being in one warm, glowy space.
                    </p>
                    <div className="hero-actions animate-up" style={{ animationDelay: '0.4s' }}>
                        <button onClick={() => navigate('/login')} className="btn-hero-primary">
                            Enter the Pilot
                        </button>
                        <button className="btn-hero-secondary">Learn More</button>
                    </div>
                </div>

                <div className="hero-grid animate-up" style={{ animationDelay: '0.6s' }}>
                    <div className="grid-card">
                        <div className="card-icon">🔥</div>
                        <h3>Cozy Analytics</h3>
                        <p>Track your money with a warm, intuitive interface.</p>
                    </div>
                    <div className="grid-card">
                        <div className="card-icon">🧠</div>
                        <h3>AI Prioritization</h3>
                        <p>Let Gemini sort your chaos into absolute clarity.</p>
                    </div>
                    <div className="grid-card">
                        <div className="card-icon">⚡</div>
                        <h3>Instant Focus</h3>
                        <p>Deep work sessions designed for neural growth.</p>
                    </div>
                </div>
            </main>

            <footer className="landing-footer">
                <p>&copy; 2026 Task Pilot. Built for the modern mind.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
