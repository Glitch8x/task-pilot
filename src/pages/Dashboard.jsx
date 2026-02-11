import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import MoneyHub from '../components/money/MoneyHub';
import TaskManager from '../components/tasks/TaskManager';
import HealthInsights from '../components/health/HealthInsights';
import './Dashboard.css';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeModule, setActiveModule] = useState('overview');

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (err) {
            console.error('Logout failed', err);
        }
    };

    const getTimeGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const getUserDisplayName = () => {
        return user?.displayName || user?.email?.split('@')[0] || 'User';
    };

    return (
        <div className="dashboard fade-in">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <img src="/assets/logo/logo.png" alt="Task Pilot" className="logo-brand" />
                </div>

                <div className="nav-section-title">Core Functions</div>
                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeModule === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveModule('overview')}
                    >
                        <span className="nav-icon">📊</span>
                        <span className="nav-label">Dashboard</span>
                    </button>
                    <button
                        className={`nav-item ${activeModule === 'money' ? 'active' : ''}`}
                        onClick={() => setActiveModule('money')}
                    >
                        <span className="module-icon sidebar-icon icon-money"></span>
                        <span className="nav-label">Money Hub</span>
                    </button>
                    <button
                        className={`nav-item ${activeModule === 'tasks' ? 'active' : ''}`}
                        onClick={() => setActiveModule('tasks')}
                    >
                        <span className="module-icon sidebar-icon icon-tasks"></span>
                        <span className="nav-label">AI Tasks</span>
                    </button>
                    <button
                        className={`nav-item ${activeModule === 'health' ? 'active' : ''}`}
                        onClick={() => setActiveModule('health')}
                    >
                        <span className="module-icon sidebar-icon icon-health"></span>
                        <span className="nav-label">Health</span>
                    </button>
                </nav>

                <div className="sidebar-footer">
                    <div className="user-profile">
                        <div className="user-avatar">
                            {user?.photoURL ? (
                                <img src={user.photoURL} alt="Avatar" />
                            ) : (
                                <span>{getUserDisplayName()[0].toUpperCase()}</span>
                            )}
                        </div>
                        <div className="user-info">
                            <div className="user-name">{getUserDisplayName()}</div>
                            <div className="user-email">{user?.email}</div>
                        </div>
                    </div>
                    <button className="btn-logout" onClick={handleLogout}>
                        <span>Sign Out</span>
                        <span className="logout-icon">↩</span>
                    </button>
                </div>
            </aside>

            <main className="main-content">
                {activeModule === 'overview' && (
                    <div className="overview-page fade-in">
                        <header className="page-header">
                            <div>
                                <h1>{getTimeGreeting()}, {getUserDisplayName().split(' ')[0]}</h1>
                                <p className="text-secondary">Here's what's happening with your Task Pilot system.</p>
                            </div>
                        </header>

                        <div className="stats-grid">
                            <div className="stat-card" onClick={() => setActiveModule('money')} style={{ cursor: 'pointer' }}>
                                <div className="stat-header">
                                    <div className="module-icon icon-money"></div>
                                    <span className="stat-trend up">+12%</span>
                                </div>
                                <div className="stat-value">$3,400</div>
                                <div className="stat-label">Money Hub</div>
                            </div>
                            <div className="stat-card" onClick={() => setActiveModule('tasks')} style={{ cursor: 'pointer' }}>
                                <div className="stat-header">
                                    <div className="module-icon icon-tasks"></div>
                                    <span className="stat-trend" style={{ background: '#dcfce7', color: '#15803d' }}>2/5 Dev</span>
                                </div>
                                <div className="stat-value">AI Tasks</div>
                                <div className="stat-label">Tasks Priority</div>
                            </div>
                            <div className="stat-card" onClick={() => setActiveModule('health')} style={{ cursor: 'pointer' }}>
                                <div className="stat-header">
                                    <div className="module-icon icon-health"></div>
                                    <span className="stat-trend" style={{ background: '#ede9fe', color: '#6d28d9' }}>6.5h</span>
                                </div>
                                <div className="stat-value">Health</div>
                                <div className="stat-label">Wellness</div>
                            </div>
                        </div>

                        <section className="dashboard-sections">
                            <div className="section-main">
                                <div className="card next-up-card">
                                    <div className="card-header">
                                        <h3>Next Up</h3>
                                        <button className="btn-text" onClick={() => setActiveModule('tasks')}>View All</button>
                                    </div>
                                    <div className="next-task">
                                        <div className="task-indicator"></div>
                                        <div className="task-content">
                                            <h4>Review Project Roadmap</h4>
                                            <p className="text-secondary">AI suggested focus session • 45m remaining</p>
                                        </div>
                                        <div className="task-time">9:30 AM</div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                {activeModule === 'money' && <MoneyHub />}

                {activeModule === 'tasks' && <TaskManager />}

                {activeModule === 'health' && <HealthInsights />}
            </main>
        </div>
    );
};

export default Dashboard;
