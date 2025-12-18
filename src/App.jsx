import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus } from 'react-icons/fa';
import StickyNote from './components/StickyNote';
import CreateTaskModal from './components/CreateTaskModal';
import NotificationToast from './components/NotificationToast';
import { requestNotificationPermission, sendNotification } from './utils/notifications';

const DEMO_TASKS = [
  { id: '1', title: 'Welcome!', type: 'text', description: 'Click the + to add a new task. You can make checklists too!', color: 'yellow', rotation: -2, time: '', checklist: [], completed: false, createdAt: Date.now() },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('sticky-tasks');
    return saved ? JSON.parse(saved) : DEMO_TASKS;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState(null); // { message }

  useEffect(() => {
    localStorage.setItem('sticky-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    requestNotificationPermission();

    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

      tasks.forEach(task => {
        if (!task.completed && task.time === currentTime && !task.notified) {
          // Check if we already notified for this minute to avoid spam, using a flag in state would be better but for simplicity:
          triggerNotification(task);
        }
      });
    }, 1000); // Check every second to be precise enough

    return () => clearInterval(interval);
  }, [tasks]);

  const triggerNotification = (task) => {
    // Mark as notified so we don't spam. In a real app we'd update the task object.
    // For this simple version, we'll just show the toast and browser notification.
    if (document.hidden) {
      sendNotification("Task Reminder!", `It's time for: ${task.title}`);
    }
    setNotification({ message: `Time for: ${task.title}` });

    // Update task to prevent re-notification efficiently
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, notified: true } : t));
  };

  const addTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const updateChecklist = (taskId, itemId) => {
    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          checklist: t.checklist.map(i => i.id === itemId ? { ...i, done: !i.done } : i)
        };
      }
      return t;
    }));
  };

  const completeTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: true } : t));
    setTimeout(() => {
      // Actually remove it after animation
      setTasks(prev => prev.filter(t => t.id !== id));
    }, 500);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Clean up old "notified" flags if time changes (simple reset logic not included for brevity, relying on unique time match)

  return (
    <div className="app-container" style={{ padding: '40px', paddingBottom: '100px' }}>
      <AnimatePresence>
        {notification && (
          <NotificationToast
            message={notification.message}
            onClose={() => setNotification(null)}
          />
        )}
      </AnimatePresence>

      <header style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', textShadow: '0 4px 10px rgba(0,0,0,0.5)', background: 'linear-gradient(to right, #ff7eb9, #7afcff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          My Sticky Board
        </h1>
        <p style={{ marginTop: '10px', fontSize: '1.2rem', color: '#aaa' }}>Drag 'em, stick 'em, get things done.</p>
      </header>

      <motion.div
        layout
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '30px',
          justifyContent: 'center',
          perspective: '1000px'
        }}
      >
        <AnimatePresence>
          {tasks.map(task => {
            // Check if overdue (simple string comparison works for HH:MM in same day)
            const now = new Date();
            const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            const isOverdue = task.time && task.time < currentTime;

            return (
              <StickyNote
                key={task.id}
                task={task}
                isOverdue={isOverdue}
                onComplete={completeTask}
                onDelete={deleteTask}
                onUpdateChecklist={updateChecklist}
              />
            );
          })}
        </AnimatePresence>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsModalOpen(true)}
        style={{
          position: 'fixed', bottom: '30px', right: '30px',
          width: '60px', height: '60px', borderRadius: '50%',
          backgroundColor: '#7afcff', color: '#222', border: 'none',
          fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', boxShadow: '0 4px 15px rgba(122, 252, 255, 0.4)',
          zIndex: 50
        }}
      >
        <FaPlus />
      </motion.button>

      <AnimatePresence>
        {isModalOpen && (
          <CreateTaskModal
            onClose={() => setIsModalOpen(false)}
            onAdd={addTask}
          />
        )}
      </AnimatePresence>

      {tasks.length === 0 && (
        <div style={{ textAlign: 'center', marginTop: '50px', color: '#555' }}>
          <h2>All done! Time to relax.</h2>
        </div>
      )}
    </div>
  );
}

export default App;
