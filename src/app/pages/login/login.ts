import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  private api = inject(ApiService);

  private router = inject(Router);

  email = '';

  password = '';

  loading = false;

  login() {

    if (!this.email || !this.password) {

      alert('Please enter email and password');

      return;
    }

    this.loading = true;

    const payload = {
      email: this.email,
      password: this.password
    };

    this.api.login(payload)
      .subscribe({

        next: (res: any) => {

          console.log(res);

          localStorage.setItem(
            'token',
            res.token
          );

          localStorage.setItem(
            'user',
            JSON.stringify(res.user)
          );

          alert('Login Successful');

          this.router.navigate(['/exam']);

          this.loading = false;
        },

        error: (err) => {

          console.log(err);

          alert('Invalid Credentials');

          this.loading = false;
        }
      });
  }
}