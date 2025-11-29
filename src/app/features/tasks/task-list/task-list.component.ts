import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TaskModalComponent } from '../../../shared/components/modal/task-modal.component';
import { MatIconModule } from '@angular/material/icon';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'task-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatPaginatorModule,
    MatIconModule,
  ],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss'],
})
export class TaskListComponent {
  search = '';
  sort: keyof Task = 'title';

  tasks: Task[] = [];
  filtered: Task[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private service: TaskService, private dialog: MatDialog, private router: Router) {
    this.load();
  }

  load() {
    this.tasks = this.service.getTasks();
    this.applyFilters();
  }

  applyFilters() {
    const lower = this.search.toLowerCase();

    this.filtered = this.tasks
      .filter((t) => t.title.toLowerCase().includes(lower))
      .sort((a, b) => a[this.sort].toString().localeCompare(b[this.sort].toString()));
  }

  openDialog(task?: Task) {
    this.dialog
      .open(TaskModalComponent, {
        width: '400px',
        data: task || null,
      })
      .afterClosed()
      .subscribe(() => this.load());
  }

  openDetails(id: string) {
    this.router.navigate(['/task', id]);
  }
}
