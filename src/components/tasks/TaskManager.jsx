import { useState, useEffect } from 'react';
import { prioritizeTasks } from '../../utils/gemini';
import './TaskManager.css';

const TaskManager = () => {
    const [focusMode, setFocusMode] = useState(false);
    const [isPrioritizing, setIsPrioritizing] = useState(false);
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('ai_os_tasks');
        return saved ? JSON.parse(saved) : [
            {
                id: 1,
                title: 'Review Task Pilot AI Logic',
                description: 'Verify prioritization weights for focus mode sessions.',
                priority: 'high',
                aiGenerated: true,
                dueDate: '9:00 AM • AI',
                completed: false
            },
            {
                id: 2,
                title: 'Analyze Q1 Spending Trends',
                description: 'Check Money Hub for potential savings in "Utility" categories.',
                priority: 'medium',
                aiGenerated: true,
                dueDate: 'Due Today',
                completed: false
            },
            {
                id: 3,
                title: 'System Health Check',
                description: 'Verify local storage persistence and API connectivity.',
                priority: 'low',
                aiGenerated: false,
                dueDate: 'Today',
                completed: false
            }
        ];
    });

    const [showAddTask, setShowAddTask] = useState(false);
    const [newTask, setNewTask] = useState({
        title: '',
        description: '',
        priority: 'medium'
    });

    useEffect(() => {
        localStorage.setItem('ai_os_tasks', JSON.stringify(tasks));
    }, [tasks]);

    const handleToggleTask = (taskId) => {
        setTasks(tasks.map(task =>
            task.id === taskId ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleAddTask = () => {
        if (!newTask.title) return;

        const task = {
            id: Date.now(),
            ...newTask,
            aiGenerated: false,
            dueDate: 'Today',
            completed: false
        };

        setTasks([...tasks, task]);
        setShowAddTask(false);
        setNewTask({ title: '', description: '', priority: 'medium' });
    };

    const handleAIPrioritize = async () => {
        if (tasks.length === 0) return;

        setIsPrioritizing(true);
        try {
            const prioritized = await prioritizeTasks(tasks);
            setTasks(prioritized);
        } catch (error) {
            console.error("Prioritization failed:", error);
        } finally {
            setIsPrioritizing(false);
        }
    };

    const handleClearCompleted = () => {
        setTasks(tasks.filter(t => !t.completed));
    };

    const nextInQueue = tasks.filter(t => !t.completed)[0];

    return (
        <div className="task-manager fade-in">
            <div className="module-header">
                <div className="flex items-center gap-md">
                    <div className="module-icon icon-tasks"></div>
                    <div>
                        <h1>AI Prioritization</h1>
                        <p className="text-secondary">Smart planning for your day</p>
                    </div>
                </div>
                <div className="header-actions">
                    <div className="focus-mode-toggle">
                        <span className="text-secondary">Focus Mode</span>
                        <div
                            className={`toggle ${focusMode ? 'active' : ''}`}
                            onClick={() => setFocusMode(!focusMode)}
                        >
                            <div className="toggle-slider"></div>
                        </div>
                    </div>
                    <button
                        className="btn btn-secondary"
                        onClick={handleAIPrioritize}
                        disabled={isPrioritizing || tasks.length === 0}
                    >
                        {isPrioritizing ? '✨ Analyzing...' : '✨ AI Prioritize'}
                    </button>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowAddTask(true)}
                    >
                        + Add Task
                    </button>
                </div>
            </div>

            {nextInQueue && (
                <div className="next-in-queue card">
                    <div className="queue-label">
                        <span className="queue-icon">🎯</span>
                        <span>NEXT IN QUEUE</span>
                    </div>
                    <h3>{nextInQueue.title}</h3>
                    <p className="text-secondary">{nextInQueue.description}</p>
                    <div className="queue-actions">
                        <button className="btn btn-primary" onClick={() => handleToggleTask(nextInQueue.id)}>
                            {nextInQueue.completed ? 'Undo' : 'Complete Now'}
                        </button>
                    </div>
                </div>
            )}

            <div className="tasks-section card">
                <div className="section-header">
                    <h3>Local Tasks</h3>
                    <div className="header-buttons">
                        <button className="btn btn-secondary btn-sm" onClick={handleClearCompleted}>
                            Clear Completed
                        </button>
                    </div>
                </div>

                <div className="tasks-grid">
                    {tasks.length === 0 ? (
                        <p className="text-center text-secondary py-lg">No tasks for today</p>
                    ) : (
                        tasks.map(task => (
                            <div
                                key={task.id}
                                className={`task-card ${task.completed ? 'completed' : ''}`}
                            >
                                <div className="task-card-header">
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => handleToggleTask(task.id)}
                                        className="task-checkbox-input"
                                    />
                                    <span className={`badge badge-${task.priority}`}>
                                        {task.priority}
                                    </span>
                                </div>

                                <h4 className="task-card-title">{task.title}</h4>
                                <p className="task-card-desc text-secondary">{task.description}</p>

                                <div className="task-card-footer">
                                    <span className="task-time text-secondary">{task.dueDate}</span>
                                    {task.aiGenerated && (
                                        <span className="ai-badge">
                                            <span className="ai-icon">✨</span>
                                            AI Optimized
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {showAddTask && (
                <div className="modal-overlay" onClick={() => setShowAddTask(false)}>
                    <div className="modal card" onClick={(e) => e.stopPropagation()}>
                        <h2>Add New Task</h2>

                        <div className="form-group">
                            <label>Task Title</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="e.g., Review project proposal"
                                value={newTask.title}
                                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                className="input"
                                placeholder="Add details..."
                                rows="3"
                                value={newTask.description}
                                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <label>Priority</label>
                            <select
                                className="input"
                                value={newTask.priority}
                                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                            >
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                        </div>

                        <div className="modal-actions">
                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowAddTask(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={handleAddTask}
                            >
                                Add Task
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskManager;
