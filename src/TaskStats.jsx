import React from 'react';
import { useTasks } from './TaskContext.jsx';

function TaskStats() {
  const { stats } = useTasks();

  // Helper function to format time (H:MM:SS)
  const formatTotalTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="stats-panel">
      <h2>Statistics</h2>
      <p>Total Tasks: <strong>{stats.totalTasks}</strong></p>
      <p>Active Tasks: <strong>{stats.activeTasks}</strong></p>
      <p>Completed Tasks: <strong>{stats.completedTasks}</strong></p>
      <p>Total Time Tracked: <strong>{formatTotalTime(stats.totalTime)}</strong></p>
    </div>
  );
}

export default TaskStats;
