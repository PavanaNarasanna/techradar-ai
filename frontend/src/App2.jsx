import React, { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [id, setID] = useState(0);


  // Fetch tasks from Java Microservice on load
  useEffect(() => {
    fetch('http://localhost:8081/api/tasks')
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error('Error fetching tasks:', err));
  }, []);

  // Add a new task via POST request
  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    fetch('http://localhost:8081/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': 'Allow' },
      body: JSON.stringify({ title, id: tasks.length +1 }),
    })
      .then((res) => res.json())
      .then((newTask) => {
        setTasks([...tasks, newTask]);
        setTitle('');
      })
      .catch((err) => console.error('Error adding task:', err));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Task Manager (React + Java Microservices)</h2>
      
      <form onSubmit={addTask} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Enter new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '8px', width: '250px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 15px' }}>Add Task</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;