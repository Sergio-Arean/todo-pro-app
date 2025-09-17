'use client';

import { Task } from "@/types/task";

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggleComplete, onDelete }: TaskItemProps) {
  return (
    <div className="task-item">
      <div className="task-content">
        <div 
          className={`task-checkbox ${task.completed ? 'completed' : ''}`}
          onClick={() => onToggleComplete(task.id, !task.completed)}
        />
        <span className={`task-text ${task.completed ? 'completed' : ''}`}>
          {task.title}
        </span>
      </div>
      <button
        className="delete-button"
        onClick={() => onDelete(task.id)}
        title="Delete task"
      >
        ×
      </button>
    </div>
  );
}
