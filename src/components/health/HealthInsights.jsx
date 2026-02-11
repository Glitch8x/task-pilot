import { useState, useEffect } from 'react';
import './HealthInsights.css';

const HealthInsights = () => {
    const [sleepHours, setSleepHours] = useState(() => {
        const saved = localStorage.getItem('health_sleep');
        return saved ? JSON.parse(saved) : 6.5;
    });

    const [waterIntake, setWaterIntake] = useState(() => {
        const saved = localStorage.getItem('health_water');
        return saved ? JSON.parse(saved) : 1.2;
    });

    const [waterGoal] = useState(2.0);
    const [showLogModal, setShowLogModal] = useState(false);
    const [logType, setLogType] = useState('sleep');

    useEffect(() => {
        localStorage.setItem('health_sleep', JSON.stringify(sleepHours));
    }, [sleepHours]);

    useEffect(() => {
        localStorage.setItem('health_water', JSON.stringify(waterIntake));
    }, [waterIntake]);

    const sleepPercentage = (sleepHours / 8) * 100;
    const waterPercentage = (waterIntake / waterGoal) * 100;

    const weekData = [
        { day: 'Mon', sleep: 7.2, water: 1.8 },
        { day: 'Tue', sleep: 6.8, water: 2.1 },
        { day: 'Wed', sleep: 7.5, water: 1.9 },
        { day: 'Thu', sleep: 6.2, water: 1.5 },
        { day: 'Fri', sleep: 7.0, water: 2.0 },
        { day: 'Sat', sleep: 8.1, water: 2.3 },
        { day: 'Sun', sleep: 6.5, water: 1.2 }
    ];

    const aiInsights = [
        {
            icon: '⚠️',
            type: 'warning',
            title: 'You might feel stressed today',
            description: 'Brain fatigue today. Your tracker shows inconsistent sleep compared to your 7-day average.'
        },
        {
            icon: '💡',
            type: 'recommendation',
            title: 'Do compensate for the lower hydration away',
            description: 'I\'ve noticed your hydration was increasing intake to 2L. Focus and manage energy daily.'
        }
    ];

    return (
        <div className="health-insights fade-in">
            <div className="module-header">
                <div>
                    <h1>❤️ Health Insights</h1>
                    <p className="text-secondary">Tuesday, May 21</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowLogModal(true)}
                >
                    + Log Data
                </button>
            </div>

            <div className="health-grid">
                <div className="habits-section card">
                    <h3>Today's Habits</h3>

                    <div className="habit-item">
                        <div className="habit-header">
                            <div className="habit-info">
                                <span className="habit-icon">😴</span>
                                <div>
                                    <div className="habit-name">Sleep</div>
                                    <div className="habit-value">{sleepHours} hours</div>
                                </div>
                            </div>
                            <div className="habit-score">{sleepPercentage.toFixed(0)}%</div>
                        </div>
                        <div className="progress-bar">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${sleepPercentage}%` }}
                            />
                        </div>
                    </div>

                    <div className="habit-item">
                        <div className="habit-header">
                            <div className="habit-info">
                                <span className="habit-icon">💧</span>
                                <div>
                                    <div className="habit-name">Hydration</div>
                                    <div className="habit-value">{waterIntake.toFixed(2)}L / {waterGoal}L</div>
                                </div>
                            </div>
                            <div className="habit-score">{waterPercentage.toFixed(0)}%</div>
                        </div>
                        <div className="progress-bar">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${waterPercentage}%` }}
                            />
                        </div>
                        <button
                            className="add-water-btn"
                            onClick={() => setWaterIntake(prev => Math.min(prev + 0.25, waterGoal))}
                        >
                            + ADD WATER (250ml)
                        </button>
                    </div>

                    <div className="week-chart">
                        <h4>7-Day Trends</h4>
                        <div className="chart-bars">
                            {weekData.map((data, index) => (
                                <div key={index} className="chart-bar-group">
                                    <div className="chart-bars-container">
                                        <div
                                            className="chart-bar sleep-bar"
                                            style={{ height: `${(data.sleep / 10) * 100}%` }}
                                            title={`Sleep: ${data.sleep}h`}
                                        />
                                        <div
                                            className="chart-bar water-bar"
                                            style={{ height: `${(data.water / 3) * 100}%` }}
                                            title={`Water: ${data.water}L`}
                                        />
                                    </div>
                                    <div className="chart-label">{data.day}</div>
                                </div>
                            ))}
                        </div>
                        <div className="chart-legend">
                            <div className="legend-item">
                                <div className="legend-color sleep-color"></div>
                                <span>Sleep</span>
                            </div>
                            <div className="legend-item">
                                <div className="legend-color water-color"></div>
                                <span>Water</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="insights-sidebar">
                    <div className="card ai-insights-card">
                        <div className="ai-header">
                            <span className="ai-icon-large">🤖</span>
                            <h3>AI Wellness Insights</h3>
                        </div>

                        <div className="insights-list">
                            {aiInsights.map((insight, index) => (
                                <div key={index} className={`insight-item insight-${insight.type}`}>
                                    <div className="insight-icon">{insight.icon}</div>
                                    <div className="insight-content">
                                        <div className="insight-title">{insight.title}</div>
                                        <div className="insight-desc text-secondary">{insight.description}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="insights-actions">
                            <button className="btn btn-primary btn-full">Set Reminders</button>
                            <button className="btn btn-secondary btn-full">View Trends</button>
                        </div>
                    </div>
                </div>
            </div>

            {showLogModal && (
                <div className="modal-overlay" onClick={() => setShowLogModal(false)}>
                    <div className="modal card" onClick={(e) => e.stopPropagation()}>
                        <h2>Log Health Data</h2>

                        <div className="form-group">
                            <label>Data Type</label>
                            <select
                                className="input"
                                value={logType}
                                onChange={(e) => setLogType(e.target.value)}
                            >
                                <option value="sleep">Sleep Hours</option>
                                <option value="water">Water Intake</option>
                            </select>
                        </div>

                        {logType === 'sleep' && (
                            <div className="form-group">
                                <label>Hours Slept</label>
                                <input
                                    type="number"
                                    className="input"
                                    placeholder="e.g., 7.5"
                                    step="0.5"
                                    min="0"
                                    max="12"
                                    value={sleepHours}
                                    onChange={(e) => setSleepHours(parseFloat(e.target.value) || 0)}
                                />
                            </div>
                        )}

                        {logType === 'water' && (
                            <div className="form-group">
                                <label>Water Intake (Liters)</label>
                                <input
                                    type="number"
                                    className="input"
                                    placeholder="e.g., 2.0"
                                    step="0.1"
                                    min="0"
                                    max="5"
                                    value={waterIntake}
                                    onChange={(e) => setWaterIntake(parseFloat(e.target.value) || 0)}
                                />
                            </div>
                        )}

                        <div className="modal-actions">
                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowLogModal(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={() => setShowLogModal(false)}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HealthInsights;
