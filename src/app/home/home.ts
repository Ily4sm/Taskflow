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
  submitedName = '';
  submitedEmail = '';
  submitted = signal(false);

  submit() {
    this.submitedName = this.name;
    this.submitedEmail = this.email;
    this.submitted.set(true);

    this.name = '';
    this.email = '';
  }
}
