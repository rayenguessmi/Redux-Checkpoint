import Task from './Task';
import './ListTask.css';

const ListTask = ({ tasks, filter, onFilterChange, onToggle, onEdit }) => {
  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'not') return !task.isDone;
    return true;
  });

  return (
    <div className="list-task">
      <div className="filter-buttons">
        <button onClick={() => onFilterChange('all')} className={`filter-button ${filter === 'all' ? 'active' : ''}`}>All</button>
        <button onClick={() => onFilterChange('done')} className={`filter-button ${filter === 'done' ? 'active' : ''}`}>Done</button>
        <button onClick={() => onFilterChange('not')} className={`filter-button ${filter === 'not' ? 'active' : ''}`}>Not Done</button>
      </div>
      <ul className="task-list">
        {filteredTasks.map(task => (
          <li key={task.id} className="task-item">
            <Task task={task} onToggle={onToggle} onEdit={onEdit} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListTask;