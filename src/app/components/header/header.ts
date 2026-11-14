import { Component } from '@angular/core';
import {pipe} from 'rxjs';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  title = 'Taskflow';
  canDelete = false;
  rename() {
    this.title = 'Mes taches';
  }
  getDate(){
    const date = new Date();
    return date.toLocaleDateString();
  }

}
