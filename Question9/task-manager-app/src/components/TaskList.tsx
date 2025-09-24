import React from 'react';
import { Task } from '../types/Task';
import TaskItem from './TaskItem';

interface TaskListProps {
    tasks: Task[];
    toggleComplete: (id: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, toggleComplete }) => {
    if (tasks.length === 0) return <p>No tasks</p>;

    return (
        <ul>
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} toggleComplete={toggleComplete} />
            ))}
        </ul>
    );
};

export default TaskList;
