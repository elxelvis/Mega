import React from 'react';
import { TaskProvider } from './TaskContext.jsx';
import TaskInput from './TaskInput.jsx';
import TaskList from './TaskList.jsx';
import TaskStats from './TaskStats.jsx';


function App() {
  return (
    <TaskProvider>
      <div className="App">
        <h1>Mini Focus Timer</h1>
        <div className="container">
          <div className="main-content">
            <TaskInput />
            <TaskList />
          </div>
          <TaskStats />
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;

