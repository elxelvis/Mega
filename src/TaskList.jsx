import React from 'react';
import { useTasks } from './TaskContext.jsx';
import TaskItem from './TaskItem.jsx';

function TaskList() {
  const { tasks } = useTasks();

  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
