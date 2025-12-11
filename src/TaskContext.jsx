import React, { createContext, useState, useContext, useEffect, useRef, useCallback, useMemo } from 'react';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  // --- Global State & Auto-Save (useState, useEffect) ---
  const [tasks, setTasks] = useState([]);
  const timerRef = useRef(null); // Ref for interval ID (useRef)

  useEffect(() => {
    // Restore tasks on page reload
    const savedTasks = localStorage.getItem('focusTasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    // Save tasks to localStorage whenever they change
    localStorage.setItem('focusTasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- Actions (useCallback) ---

  const stopAllTimers = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    // Ensure all tasks are marked as not running in state
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.isRunning ? { ...task, isRunning: false } : task
      )
    );
  }, []);

  const addTask = useCallback((title) => {
    const newTask = {
      id: Date.now(),
      title,
      timeTracked: 0,
      isCompleted: false,
      isRunning: false,
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prevTasks => {
      const remainingTasks = prevTasks.filter(task => task.id !== id);
      // If the deleted task was running, stop the global timer
      if (prevTasks.find(t => t.id === id && t.isRunning)) {
        stopAllTimers();
      }
      return remainingTasks;
    });
  }, [stopAllTimers]);

  const markDone = useCallback((id) => {
    setTasks(prevTasks => {
      const updatedTasks = prevTasks.map(task =>
        task.id === id ? { ...task, isCompleted: true, isRunning: false } : task
      );
      // If the marked task was running, stop the global timer
      if (prevTasks.find(t => t.id === id && t.isRunning)) {
        stopAllTimers();
      }
      return updatedTasks;
    });
  }, [stopAllTimers]);

  const toggleTimer = useCallback((id) => {
    // 1. Stop any currently running timer globally
    stopAllTimers();

    // 2. Find the target task's current state in the current render cycle
    const wasRunning = tasks.find(t => t.id === id)?.isRunning;

    // 3. Update state for all tasks
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === id) {
          // Toggle running state for the selected task
          return { ...task, isRunning: !wasRunning };
        } else {
          // Ensure all others are stopped
          return { ...task, isRunning: false };
        }
      })
    );
  }, [stopAllTimers, tasks]); // Dependency on 'tasks' is necessary here to access the current state of tasks within the useCallback closure

  // --- Timer Logic (useEffect, useRef) ---

  useEffect(() => {
    const activeTask = tasks.find(t => t.isRunning);

    if (activeTask) {
      // Start the interval
      timerRef.current = setInterval(() => {
        setTasks(prevTasks =>
          prevTasks.map(task =>
            task.id === activeTask.id
              ? { ...task, timeTracked: task.timeTracked + 1 }
              : task
          )
        );
      }, 1000);
    } else {
      // Stop the interval if no task is active
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    // Cleanup function: important to clear interval when component unmounts or dependencies change
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [tasks]); // Re-run effect when `tasks` state changes (specifically when isRunning flags change)

  // --- Statistics (useMemo) ---

  const stats = useMemo(() => {
    const totalTasks = tasks.length;
    const activeTasks = tasks.filter(t => t.isRunning).length;
    const completedTasks = tasks.filter(t => t.isCompleted).length;
    const totalTime = tasks.reduce((acc, task) => acc + task.timeTracked, 0);

    return { totalTasks, activeTasks, completedTasks, totalTime };
  }, [tasks]); // Only recalculate when tasks change

  // --- Context Value ---

  const contextValue = {
    tasks,
    stats,
    addTask,
    deleteTask,
    markDone,
    toggleTimer,
  };

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
};

// Custom hook to use the TaskContext easily
export const useTasks = () => useContext(TaskContext);
