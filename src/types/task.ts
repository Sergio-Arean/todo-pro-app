export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export type CreateTask = Omit<Task, 'id' | 'createdAt'>;

export type UpdateTask = Partial<CreateTask>;
