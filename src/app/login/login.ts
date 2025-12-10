import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  errorMessage: string = ''; 

  constructor(private router: Router) {}

  onSubmit(form: any) {
    if(form.valid) {
      const enteredEmail = form.value.username;
      const enteredPassword = form.value.password;

      //Saved User from Local Storage
      const storedEmail = localStorage.getItem('registeredEmail');
      const storedPassword = localStorage.getItem('registeredPassword');

      // 2. Check MATCH
      if (enteredEmail === storedEmail && enteredPassword === storedPassword) {
        // Success!
        localStorage.setItem('isLoggedIn', 'true');
        console.log('Login successful');
        this.router.navigate(['/home']);
      } else {
        // Failure!
        if (!storedEmail) {
            this.errorMessage = 'No account found. Please Signup first!';
        } else {
            this.errorMessage = 'Invalid Email or Password!';
        }
      }
    }
  }
}