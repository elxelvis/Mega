import React, { useState, useRef, useEffect } from 'react';
import { useTasks } from './TaskContext.jsx';

function TaskInput() {
  const [title, setTitle] = useState('');
  const inputRef = useRef(null); // useRef for focusing
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return; // Empty tasks not allowed

    addTask(title.trim());
    setTitle(''); // Clear input field
    inputRef.current.focus(); // Automatically focus using useRef
  };

  // Focus the input on initial load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <form onSubmit={handleSubmit} className="task-input-form">
      <input
        type="text"
        placeholder="Enter a new task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        ref={inputRef}
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskInput;
