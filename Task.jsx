import { useState } from 'react';
import './Task.css';

const Task = ({ task, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleEdit = () => {
    if (isEditing) {
      onEdit(task.id, editDescription);
    }
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    setEditDescription(task.description);
    setIsEditing(false);
  };

  return (
    <div className="task">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => onToggle(task.id)}
        className="task-checkbox"
      />
      {isEditing ? (
        <input
          type="text"
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          className="task-input"
        />
      ) : (
        <span className={`task-text ${task.isDone ? 'done' : ''}`}>
          {task.description}
        </span>
      )}
      <button onClick={handleEdit} className="task-button">
        {isEditing ? 'Save' : 'Edit'}
      </button>
      {isEditing && <button onClick={handleCancel} className="task-button cancel">Cancel</button>}
    </div>
  );
};

export default Task;