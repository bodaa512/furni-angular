import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  name = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';
  agreeTerms = true;
  errorMessage = '';
  successMessage = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/home']);
    }
  }

  onSubmit(): void {
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill out all required fields.';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters long.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match. Please verify.';
      return;
    }

    if (!this.agreeTerms) {
      this.errorMessage = 'Please agree to the Terms of Service & Privacy Policy.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    setTimeout(() => {
      const res = this.authService.register({
        name: this.name,
        email: this.email,
        password: this.password,
        phone: this.phone
      });
      this.loading = false;

      if (res.success) {
        this.successMessage = res.message;
        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 900);
      } else {
        this.errorMessage = res.message;
      }
    }, 600);
  }
}
