'use client';

import { useState, useEffect } from 'react';
import { Task, CreateTask } from '@/types/task';
import { TaskForm } from '@/components/TaskForm';
import { TaskList } from '@/components/TaskList';
import { Card } from '@/components/ui/card';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Load tasks from localStorage on component mount
  useEffect(() => {
    setIsClient(true);
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        // Convert string dates back to Date objects
        const tasksWithDates = parsedTasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt)
        }));
        setTasks(tasksWithDates);
      } catch (error) {
        console.error('Failed to parse tasks from localStorage', error);
      }
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (isClient) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks, isClient]);

  const addTask = (taskData: CreateTask) => {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date()
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string, completed: boolean) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">To-Do Pro</h1>
        <p className="app-subtitle">Organize your tasks with style and efficiency</p>
      </header>

      <div className="task-form-container">
        <TaskForm onSubmit={addTask} />
      </div>

      <TaskList 
        tasks={tasks} 
        onToggleComplete={toggleTask} 
        onDelete={deleteTask} 
      />
    </div>
  );
}
