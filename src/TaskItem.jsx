import React, { memo } from 'react';
import { useTasks } from './TaskContext.jsx';

// Helper function to format time (00:00)
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// Using memo for performance optimization, although not strictly required by the prompt
const TaskItem = memo(({ task }) => {
  const { deleteTask, markDone, toggleTimer } = useTasks();

  const handleToggle = () => toggleTimer(task.id);
  const handleDelete = () => deleteTask(task.id);
  const handleDone = () => markDone(task.id);

  return (
    <li className={`task-item ${task.isCompleted ? 'completed' : ''} ${task.isRunning ? 'running' : ''}`}>
      <span className="task-title">{task.title}</span>
      <span className="task-time">{formatTime(task.timeTracked)}</span>
      <div className="actions">
        {!task.isCompleted && (
          <>
            <button onClick={handleToggle}>
              {task.isRunning ? '⏸️ Stop' : '▶️ Start'}
            </button>
            <button onClick={handleDone}>✅ Done</button>
          </>
        )}
        <button onClick={handleDelete} className="delete-btn">❌ Delete</button>
      </div>
    </li>
  );
});

export default TaskItem;
