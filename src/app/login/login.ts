import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class Login {
  email: string = '';
  password: string = '';
  message: string = '';

  constructor(
    private router: Router,
    private http: HttpClient
  ) { }

  login() {
    this.http.post(
      'https://spring-boot-login-3yiy.onrender.com/api/users/login',
      {
        email: this.email,
        password: this.password
      },
      { responseType: 'text' }
    ).subscribe({
      next: (res) => {
        if (res === 'Login Successful') {
          alert('Login Successful!');
          this.message = 'Login Successful!';
          this.router.navigate(['/header']);
        } else {
          alert('Invalid Email or Password!');
          this.message = 'Invalid Email or Password!';
        }
      },
      error: (err) => {
        console.log(err);
        alert('Login Unsuccessful!');
      }
    });
  }
    onSignUp(){
      this.router.navigate(['./signup']);
    }

}