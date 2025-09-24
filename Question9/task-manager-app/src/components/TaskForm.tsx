import React, { useState } from 'react';
import { Task, Priority } from '../types/Task';

interface TaskFormProps {
    addTask: (task: Task) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ addTask }) => {
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<Priority>(Priority.Medium);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newTask: Task = {
            id: Date.now(),
            description,
            completed: false,
            priority,
        };

        addTask(newTask);
        setDescription('');
        setPriority(Priority.Medium);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            />
            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
            >
                {Object.values(Priority).map((level) => (
                    <option key={level} value={level}>
                        {level}
                    </option>
                ))}
            </select>
            <button type="submit">Add Task</button>
        </form>
    );
};

export default TaskForm;
