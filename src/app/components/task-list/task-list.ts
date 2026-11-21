import { Component, signal, computed } from '@angular/core';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss'
})
export class TaskList {

  tasks = signal<Task[]>([]);

  count = computed(() => this.tasks().length);

  add(task: Task) {
    this.tasks.update(items => [...items, task]);
  }

  clearTasks(){
    this.clear();
  }

  clear() {
    this.tasks.set([]);
  }
}