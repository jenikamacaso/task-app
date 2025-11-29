import { Injectable } from '@angular/core';
import { faker } from '@faker-js/faker';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = [];

  constructor() {
    this.seed();
  }

  private seed() {
    const statuses = ['Pending', 'In progress', 'Done'] as const;
    for (let i = 0; i < 20; i++) {
      this.tasks.push({
        id: faker.string.uuid(),
        title: faker.lorem.words(3),
        description: faker.lorem.sentences(2),
        createdAt: faker.date.past(),
        status: faker.helpers.arrayElement(statuses),
      });
    }
  }

  getTasks() {
    return [...this.tasks];
  }

  getTask(id: string) {
    return this.tasks.find((t) => t.id === id) || null;
  }

  create(task: Omit<Task, 'id' | 'createdAt'>) {
    const t: Task = {
      id: faker.string.uuid(),
      createdAt: new Date(),
      ...task,
    };
    this.tasks.push(t);
    return t;
  }

  update(id: string, updated: Partial<Task>) {
    const i = this.tasks.findIndex((t) => t.id === id);
    if (i !== -1) this.tasks[i] = { ...this.tasks[i], ...updated };
  }

  delete(id: string) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }
}
