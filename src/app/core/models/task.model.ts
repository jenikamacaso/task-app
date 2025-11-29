export type TaskStatus = 'Pending' | 'In progress' | 'Done';

export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  status: TaskStatus;
}
