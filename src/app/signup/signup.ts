import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import {Router} from '@angular/router';
@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html'
})
export class Signup {

 
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  message: string = '';

  constructor(private http: HttpClient,private router:Router) {}
  
  signup() {

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match';
      return;
    }
    
    this.http.post(
      'https://spring-boot-login-3yiy.onrender.com/api/users/register',
      {
       
        email: this.email,
        password: this.password
      },
      { responseType: 'text' }
    ).subscribe({
      next: (res) => {
        alert(res);
        this.message = res;
          this.router.navigate(['/login']);
      },
      error: () => {
        alert('Registration Failed!');
      }
    });

  }
    
    
    
}