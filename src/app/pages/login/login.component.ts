import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = true;
  errorMessage = '';
  successMessage = '';
  loading = false;
  showPassword = false;

  private returnUrl = '/home';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/home';
    if (this.authService.isLoggedIn()) {
      this.router.navigate([this.returnUrl]);
    }
  }

  fillDemo(type: 'admin' | 'user'): void {
    if (type === 'admin') {
      this.email = 'admin@furni.com';
      this.password = 'password123';
    } else {
      this.email = 'user@furni.com';
      this.password = 'password123';
    }
    this.errorMessage = '';
  }

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter both email and password.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    setTimeout(() => {
      const res = this.authService.login(this.email, this.password);
      this.loading = false;

      if (res.success) {
        this.successMessage = res.message;
        setTimeout(() => {
          this.router.navigateByUrl(this.returnUrl);
        }, 800);
      } else {
        this.errorMessage = res.message;
      }
    }, 600);
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}
