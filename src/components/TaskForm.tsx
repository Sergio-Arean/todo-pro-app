'use client';

import { useState } from "react";
import { CreateTask } from "@/types/task";

interface TaskFormProps {
  onSubmit: (task: CreateTask) => void;
}

export function TaskForm({ onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSubmit({
      title: title.trim(),
      completed: false,
    });
    
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        className="task-input"
      />
      <button 
        type="submit" 
        className="add-button"
      >
        + Add Task
      </button>
    </form>
  );
}
