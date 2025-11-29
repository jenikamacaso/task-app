import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { Task } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { TaskModalComponent } from '../../../shared/components/modal/task-modal.component';

@Component({
  selector: 'task-details',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.scss'],
})
export class TaskDetailsComponent {
  task: Task | null = null;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private dialog: MatDialog,
    private service: TaskService
  ) {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.task = this.service.getTask(id);
  }

  delete() {
    if (!this.task) return;
    this.service.delete(this.task.id);
    this.router.navigate(['/']);
  }

  edit() {
    this.dialog
      .open(TaskModalComponent, {
        width: '400px',
        data: this.task,
      })
      .afterClosed()
      .subscribe(() => (this.task = this.service.getTask(this.task!.id)));
  }
}
