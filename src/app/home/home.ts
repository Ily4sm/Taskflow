import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  name = '';
  email = '';
  submitted = signal(false);

  submit() {
    this.submitted.set(true);
  }
}
