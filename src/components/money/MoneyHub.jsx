import { useState, useEffect } from 'react';
import CircularProgress from './CircularProgress';
import './MoneyHub.css';

const MoneyHub = () => {
    const [monthlyLimit, setMonthlyLimit] = useState(() => {
        const saved = localStorage.getItem('money_limit');
        return saved ? JSON.parse(saved) : 4000;
    });

    const [currentSpending, setCurrentSpending] = useState(0);

    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('money_transactions');
        return saved ? JSON.parse(saved) : [
            { id: 1, name: 'Groceries', category: 'food', amount: 124.50, date: 'May 8 • 3:43' },
            { id: 2, name: 'SaaS Subscription', category: 'subscription', amount: 54.99, date: 'Adobe Creative Cloud • May 7' }
        ];
    });

    const [emailAlertsEnabled, setEmailAlertsEnabled] = useState(true);
    const [showAddTransaction, setShowAddTransaction] = useState(false);
    const [newTransaction, setNewTransaction] = useState({
        name: '',
        amount: '',
        category: 'other'
    });

    useEffect(() => {
        localStorage.setItem('money_transactions', JSON.stringify(transactions));
        // Calculate total spending
        const total = transactions.reduce((acc, curr) => acc + curr.amount, 0);
        setCurrentSpending(total);
    }, [transactions]);

    useEffect(() => {
        localStorage.setItem('money_limit', JSON.stringify(monthlyLimit));
    }, [monthlyLimit]);

    const usagePercentage = monthlyLimit > 0 ? (currentSpending / monthlyLimit) * 100 : 0;
    const isWarning = usagePercentage >= 80;
    const isCritical = usagePercentage >= 100;

    const categoryIcons = {
        food: '🛒',
        subscription: '💳',
        transport: '🚗',
        entertainment: '🎬',
        health: '💊',
        other: '📦'
    };

    const handleAddTransaction = () => {
        if (!newTransaction.name || !newTransaction.amount) return;

        const transaction = {
            id: Date.now(),
            name: newTransaction.name,
            amount: parseFloat(newTransaction.amount),
            category: newTransaction.category,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' • ' + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
        };

        setTransactions([transaction, ...transactions]);
        setShowAddTransaction(false);
        setNewTransaction({ name: '', amount: '', category: 'other' });
    };

    return (
        <div className="money-hub fade-in">
            <div className="module-header">
                <div className="flex items-center gap-md">
                    <div className="module-icon icon-money"></div>
                    <div>
                        <h1>Money Hub</h1>
                        <p className="text-secondary">Track your spending and stay within budget</p>
                    </div>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowAddTransaction(true)}
                >
                    + Add Transaction
                </button>
            </div>

            <div className="money-grid">
                <div className="budget-overview card">
                    <div className="budget-center">
                        <CircularProgress
                            percentage={usagePercentage}
                            size={240}
                        />
                    </div>

                    <div className="budget-details">
                        <div className="budget-amount">
                            <div className="amount-large">${currentSpending.toLocaleString()}</div>
                            <div className="amount-limit text-secondary">
                                of <input
                                    type="number"
                                    className="limit-input"
                                    value={monthlyLimit}
                                    onChange={(e) => setMonthlyLimit(parseFloat(e.target.value) || 0)}
                                />
                            </div>
                        </div>

                        {isCritical && (
                            <div className="alert alert-critical">
                                <span className="alert-icon">⚠️</span>
                                <span>Budget Limit Exceeded!</span>
                            </div>
                        )}

                        {isWarning && !isCritical && (
                            <div className="alert alert-warning">
                                <span className="alert-icon">⚠️</span>
                                <span>Critical Limit Approaching</span>
                            </div>
                        )}

                        <div className="smart-prediction">
                            <div className="prediction-icon">🤖</div>
                            <div>
                                <div className="prediction-title">Smart Prediction</div>
                                <div className="prediction-text text-secondary">
                                    Estimated ${((monthlyLimit - currentSpending) / 20).toFixed(2)} on projected items
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="money-sidebar">
                    <div className="card automation-card">
                        <h3>Automation</h3>
                        <div className="automation-item">
                            <div className="automation-info">
                                <div className="automation-icon">📧</div>
                                <div>
                                    <div className="automation-title">Email Alerts</div>
                                    <div className="automation-desc text-secondary">Triggers at 80% & 100%</div>
                                </div>
                            </div>
                            <div
                                className={`toggle ${emailAlertsEnabled ? 'active' : ''}`}
                                onClick={() => setEmailAlertsEnabled(!emailAlertsEnabled)}
                            >
                                <div className="toggle-slider"></div>
                            </div>
                        </div>
                    </div>

                    <div className="card transactions-card">
                        <div className="card-header">
                            <h3>Recent Transactions</h3>
                            <button
                                className="btn-text"
                                onClick={() => {
                                    if (window.confirm('Clear all transactions?')) {
                                        setTransactions([]);
                                    }
                                }}
                            >
                                Clear All
                            </button>
                        </div>

                        <div className="transactions-list">
                            {transactions.length === 0 ? (
                                <p className="text-center text-secondary py-lg">No transactions yet</p>
                            ) : (
                                transactions.map(transaction => (
                                    <div key={transaction.id} className="transaction-item">
                                        <div className="transaction-icon">
                                            {categoryIcons[transaction.category]}
                                        </div>
                                        <div className="transaction-info">
                                            <div className="transaction-name">{transaction.name}</div>
                                            <div className="transaction-date text-secondary">{transaction.date}</div>
                                        </div>
                                        <div className="transaction-amount">-${transaction.amount.toFixed(2)}</div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {showAddTransaction && (
                <div className="modal-overlay" onClick={() => setShowAddTransaction(false)}>
                    <div className="modal card" onClick={(e) => e.stopPropagation()}>
                        <h2>Add Transaction</h2>

                        <div className="form-group">
                            <label>Transaction Name</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="e.g., Coffee at Starbucks"
                                value={newTransaction.name}
                                onChange={(e) => setNewTransaction({ ...newTransaction, name: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Amount ($)</label>
                            <input
                                type="number"
                                className="input"
                                placeholder="0.00"
                                value={newTransaction.amount}
                                onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Category</label>
                            <select
                                className="input"
                                value={newTransaction.category}
                                onChange={(e) => setNewTransaction({ ...newTransaction, category: e.target.value })}
                            >
                                <option value="food">Food & Groceries</option>
                                <option value="subscription">Subscriptions</option>
                                <option value="transport">Transportation</option>
                                <option value="entertainment">Entertainment</option>
                                <option value="health">Health</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="modal-actions">
                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowAddTransaction(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={handleAddTransaction}
                            >
                                Add Transaction
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MoneyHub;
