import React from 'react';
import { Task } from '../types/Task';

interface TaskItemProps {
    task: Task;
    toggleComplete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, toggleComplete }) => {
    return (
        <li style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(task.id)}
            />
            {task.description} - <strong>{task.priority}</strong>
        </li>
    );
};

export default TaskItem;
