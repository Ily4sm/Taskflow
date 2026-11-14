
import { Component } from '@angular/core';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss'
})
export class TaskList {

  tasks = [
    { id: 1, title: 'task 1' },
    { id: 2, title: 'task 2' },
    { id: 3, title: 'task 3' }
  ];

  clearTasks() {
    this.tasks = [];
  }
}