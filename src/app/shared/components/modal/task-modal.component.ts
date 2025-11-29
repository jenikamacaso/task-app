import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogContent,
  MatDialogActions,
} from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { Task, TaskStatus } from '../../../core/models/task.model';
import { TaskService } from '../../../core/services/task.service';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'task-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogContent,
    MatDatepickerModule,
    MatDialogActions,
    MatNativeDateModule,
  ],
  providers: [MatDatepickerModule],
  templateUrl: './task-modal.component.html',
})
export class TaskModalComponent {
  title = '';
  description = '';
  status: TaskStatus = 'Pending';

  constructor(
    @Inject(MAT_DIALOG_DATA) public task: Task | null,
    private dialog: MatDialogRef<TaskModalComponent>,
    private service: TaskService
  ) {}

  ngOnInit() {
    if (this.task) {
      this.title = this.task.title;
      this.description = this.task.description;
      this.status = this.task.status;
    }
  }

  save() {
    if (this.task) {
      this.service.update(this.task.id, {
        title: this.title,
        description: this.description,
        status: this.status,
      });
    } else {
      this.service.create({
        title: this.title,
        description: this.description,
        status: this.status,
      });
    }

    this.dialog.close(true);
  }
}
