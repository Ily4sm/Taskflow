import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import {Header} from './components/header/header';
import {TaskList} from './components/task-list/task-list';
import {pipe} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, About, Header, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('taskflow');
  getDate(){
    const date = new Date();
    return date.toLocaleDateString();
  }
}

