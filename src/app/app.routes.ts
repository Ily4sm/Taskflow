import { Routes } from '@angular/router';
import { TaskList } from './components/task-list/task-list';
import { Header } from './components/header/header';

export const routes: Routes = [
    {
        path: 'tasks',
        component: TaskList
    },
    {
        path: 'header',
        component: Header
    },
];
