import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;
  errorMessage = '';

  onSubmit(): void {
    if (!this.formData.firstName || !this.formData.email || !this.formData.message) {
      this.errorMessage = 'Please fill out all required fields.';
      return;
    }

    this.submitted = true;
    this.errorMessage = '';

    setTimeout(() => {
      this.formData = {
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: ''
      };
    }, 500);
  }
}
