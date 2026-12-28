import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Header } from './components/header/header';
import { PersonList } from './components/person-list/person-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, Header, PersonList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}