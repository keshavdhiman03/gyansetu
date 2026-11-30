import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  email = '';
  password = '';
  showPassword = signal(false);
  loading = signal(false);
  errorMessage = signal('');

  async login() {
    this.errorMessage.set('');
    if (!this.email.trim() || !this.password) {
      this.errorMessage.set('Please enter both your email address and password.');
      return;
    }

    this.loading.set(true);
    try {
      await this.authService.signIn(this.email.trim(), this.password);
      this.router.navigate(['/dashboard']);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign-in failed. Check your credentials.';
      // If Firebase is not configured with real keys yet, provide a helpful message
      if (msg.includes('api-key-not-valid') || msg.includes('configuration')) {
        this.errorMessage.set('Firebase auth is not configured yet. Use "Continue to Demo Dashboard" below to preview.');
      } else {
        this.errorMessage.set(msg);
      }
    } finally {
      this.loading.set(false);
    }
  }

  togglePassword() {
    this.showPassword.update(v => !v);
  }
}
