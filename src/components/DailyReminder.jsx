import React, { useState, useEffect, useRef } from 'react'
import '../pages/Page.css'

const DailyReminder = () => {
  const [showReminder, setShowReminder] = useState(false);
  const [reminderTime, setReminderTime] = useState('18:00');
  const [emailAddress, setEmailAddress] = useState('');
  const [formData, setFormData] = useState({
    tasks: '',
    learnings: '',
    tomorrowPlans: '',
    challenges: '',
    achievements: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState('');
  const intervalRef = useRef(null);

  // Check for reminder time every minute
  useEffect(() => {
    const checkReminderTime = () => {
      const now = new Date();
      const currentTime = now.toTimeString().slice(0, 5); // HH:MM format
      const savedTime = localStorage.getItem('reminderTime') || reminderTime;
      
      if (currentTime === savedTime && !showReminder) {
        setShowReminder(true);
        // Don't show again until next day
        setTimeout(() => {
          setShowReminder(false);
        }, 60000); // Hide after 1 minute
      }
    };

    // Check every minute
    intervalRef.current = setInterval(checkReminderTime, 60000);
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [reminderTime, showReminder]);

  // Load saved settings
  useEffect(() => {
    const savedTime = localStorage.getItem('reminderTime');
    const savedEmail = localStorage.getItem('reminderEmail');
    if (savedTime) setReminderTime(savedTime);
    if (savedEmail) setEmailAddress(savedEmail);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const saveSettings = () => {
    localStorage.setItem('reminderTime', reminderTime);
    localStorage.setItem('reminderEmail', emailAddress);
    alert('Settings saved successfully!');
  };

  const sendEmail = async () => {
    if (!emailAddress) {
      alert('Please set an email address first!');
      return;
    }

    setIsSending(true);
    setSendStatus('');

    try {
      const emailContent = `
📅 Daily Progress Report - ${new Date().toLocaleDateString()}

🎯 Tasks Completed Today:
${formData.tasks || 'No tasks recorded'}

💡 What I Learned Today:
${formData.learnings || 'No learnings recorded'}

📋 Plans for Tomorrow:
${formData.tomorrowPlans || 'No plans recorded'}

🚧 Challenges Faced:
${formData.challenges || 'No challenges recorded'}

🏆 Key Achievements:
${formData.achievements || 'No achievements recorded'}

---
Generated at: ${new Date().toLocaleString()}
      `.trim();

      // Send email via backend API
      const response = await fetch('http://localhost:3001/api/send-daily-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: emailAddress,
          subject: `Daily Progress Report - ${new Date().toLocaleDateString()}`,
          content: emailContent
        })
      });

      if (response.ok) {
        setSendStatus('✅ Report sent successfully!');
        // Clear form after successful send
        setFormData({
          tasks: '',
          learnings: '',
          tomorrowPlans: '',
          challenges: '',
          achievements: ''
        });
        setTimeout(() => {
          setShowReminder(false);
        }, 2000);
      } else {
        setSendStatus('❌ Failed to send report');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setSendStatus('❌ Error sending report');
    } finally {
      setIsSending(false);
    }
  };

  const closeReminder = () => {
    setShowReminder(false);
  };

  const snoozeReminder = () => {
    setShowReminder(false);
    // Snooze for 30 minutes
    setTimeout(() => {
      setShowReminder(true);
    }, 30 * 60 * 1000);
  };

  if (!showReminder) {
    return null;
  }

  return (
    <div className="reminder-overlay">
      <div className="reminder-modal">
        <div className="reminder-header">
          <h2>🕐 Daily Progress Reminder</h2>
          <button onClick={closeReminder} className="close-btn">✕</button>
        </div>

        <div className="reminder-content">
          <p className="reminder-message">
            Time to reflect on your day! Fill out your progress report.
          </p>

          <div className="reminder-form">
            <div className="form-group">
              <label>🎯 Tasks Completed Today:</label>
              <textarea
                value={formData.tasks}
                onChange={(e) => handleInputChange('tasks', e.target.value)}
                placeholder="List all tasks you completed today..."
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>💡 What I Learned Today:</label>
              <textarea
                value={formData.learnings}
                onChange={(e) => handleInputChange('learnings', e.target.value)}
                placeholder="What new skills or knowledge did you gain?"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>📋 Plans for Tomorrow:</label>
              <textarea
                value={formData.tomorrowPlans}
                onChange={(e) => handleInputChange('tomorrowPlans', e.target.value)}
                placeholder="What are your main goals for tomorrow?"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>🚧 Challenges Faced:</label>
              <textarea
                value={formData.challenges}
                onChange={(e) => handleInputChange('challenges', e.target.value)}
                placeholder="Any obstacles or difficulties you encountered?"
                rows="2"
              />
            </div>

            <div className="form-group">
              <label>🏆 Key Achievements:</label>
              <textarea
                value={formData.achievements}
                onChange={(e) => handleInputChange('achievements', e.target.value)}
                placeholder="What are you most proud of today?"
                rows="2"
              />
            </div>

            <div className="form-group">
              <label>📧 Email Address:</label>
              <input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label>⏰ Reminder Time:</label>
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
              />
              <button onClick={saveSettings} className="save-settings-btn">
                Save Settings
              </button>
            </div>
          </div>

          {sendStatus && (
            <div className={`send-status ${sendStatus.includes('✅') ? 'success' : 'error'}`}>
              {sendStatus}
            </div>
          )}

          <div className="reminder-actions">
            <button 
              onClick={sendEmail} 
              className="send-btn"
              disabled={isSending}
            >
              {isSending ? 'Sending...' : '📧 Send Report'}
            </button>
            <button onClick={snoozeReminder} className="snooze-btn">
              ⏰ Snooze 30 min
            </button>
            <button onClick={closeReminder} className="dismiss-btn">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailyReminder
