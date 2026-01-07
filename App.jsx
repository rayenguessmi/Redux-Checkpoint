import { useState } from 'react'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (description) => {
    setTasks([...tasks, { id: Date.now(), description, isDone: false }]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, isDone: !task.isDone } : task
    ));
  };

  const editTask = (id, newDescription) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, description: newDescription } : task
    ));
  };

  return (
    <div className="app">
      <h1>Todo App</h1>
      <AddTask onAdd={addTask} />
      <ListTask 
        tasks={tasks} 
        filter={filter} 
        onFilterChange={setFilter} 
        onToggle={toggleTask} 
        onEdit={editTask} 
      />
    </div>
  )
}

export default App
