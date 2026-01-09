import React, { useState, useEffect } from 'react'
import './Page.css'

const DailyTask = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [learnings, setLearnings] = useState('');
  const [tomorrowPlans, setTomorrowPlans] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('dailyTaskData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setTasks(parsed.tasks || []);
      setLearnings(parsed.learnings || '');
      setTomorrowPlans(parsed.tomorrowPlans || '');
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    const dataToSave = {
      tasks,
      learnings,
      tomorrowPlans,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('dailyTaskData', JSON.stringify(dataToSave));
  }, [tasks, learnings, tomorrowPlans]);

  const addTask = () => {
    if (newTask.trim()) {
      const taskItem = {
        id: Date.now(),
        text: newTask.trim(),
        completed: false,
        createdAt: new Date().toLocaleString(),
        type: 'task'
      };
      setTasks([...tasks, taskItem]);
      setNewTask('');
    }
  };

  const addLearning = () => {
    if (learnings.trim()) {
      const learningItem = {
        id: Date.now(),
        text: learnings.trim(),
        createdAt: new Date().toLocaleString(),
        type: 'learning'
      };
      setTasks([...tasks, learningItem]);
      setLearnings('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Daily Task & Learning Tracker</h1>
        <div className="date-display">{getCurrentDate()}</div>
      </div>
      
      <div className="page-content">
        <div className="daily-task-view">
          {/* Greeting Section */}
          <div className="greeting-section">
            <h2>{getGreeting()}! 👋</h2>
            <p>Time to track your progress and plan your tomorrow!</p>
          </div>

          {/* Quick Add Section */}
          <div className="quick-add-section">
            <div className="input-group">
              <input
                type="text"
                placeholder="What did you accomplish today?"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTask()}
                className="task-input"
              />
              <button onClick={addTask} className="add-btn">
                Add Task
              </button>
            </div>
            
            <div className="input-group">
              <input
                type="text"
                placeholder="What did you learn today?"
                value={learnings}
                onChange={(e) => setLearnings(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addLearning()}
                className="task-input"
              />
              <button onClick={addLearning} className="add-btn">
                Add Learning
              </button>
            </div>
          </div>

          {/* Tomorrow Planning */}
          <div className="tomorrow-section">
            <h3>📅 Plan for Tomorrow</h3>
            <textarea
              placeholder="What are your main goals for tomorrow?"
              value={tomorrowPlans}
              onChange={(e) => setTomorrowPlans(e.target.value)}
              className="tomorrow-input"
              rows="3"
            />
          </div>

          {/* 6 PM Reminder Setup */}
          <div className="reminder-section">
            <h3>⏰ Daily 6 PM Reminder</h3>
            <div className="reminder-card">
              <p>Set a daily reminder to:</p>
              <ul>
                <li>Review today's accomplishments</li>
                <li>Plan tomorrow's priorities</li>
                <li>Set learning goals</li>
                <li>Track your progress</li>
              </ul>
              <div className="reminder-time">
                <input
                  type="time"
                  defaultValue="18:00"
                  className="time-input"
                />
                <button className="set-reminder-btn">
                  Set Daily Reminder
                </button>
              </div>
            </div>
          </div>

          {/* Tasks List */}
          <div className="tasks-section">
            <div className="section-header">
              <h3>Today's Activities</h3>
              <div className="task-stats">
                <span className="stat-item">
                  Active: <strong>{activeTasks.length}</strong>
                </span>
                <span className="stat-item">
                  Completed: <strong>{completedTasks.length}</strong>
                </span>
                <button onClick={clearCompleted} className="clear-btn">
                  Clear Completed
                </button>
              </div>
            </div>

            <div className="tasks-list">
              {tasks.map(item => (
                <div key={item.id} className={`task-item ${item.completed ? 'completed' : ''} ${item.type === 'learning' ? 'learning-item' : ''}`}>
                  <div className="task-content">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleTask(item.id)}
                      className="task-checkbox"
                    />
                    <span className={`task-text ${item.completed ? 'completed-text' : ''}`}>
                      {item.type === 'learning' ? '💡 ' : '📝 '}
                      {item.text}
                    </span>
                    <span className="task-time">{item.createdAt}</span>
                  </div>
                  <button 
                    onClick={() => deleteTask(item.id)} 
                    className="delete-btn"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailyTask
