import { Component } from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../services/auth';


@Component({
  selector: 'app-login',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl: './login.html',
  styleUrl: './login.css'
})


export class Login {

  // Show / Hide Password
  showPassword = false;

  // Login Success Message
  loginSuccess = false;

  // Login Error Message
  errorMessage = '';


  // Constructor
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}


  // Login Form
  loginForm = new FormGroup({

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ])

  });


  // Show / Hide Password
  togglePassword() {

    this.showPassword = !this.showPassword;

  }


  // Login
  login() {

    // Clear old messages
    this.loginSuccess = false;
    this.errorMessage = '';


    // Check validation
    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;
    }


    // Get login data
    const loginData = {

      email: this.loginForm.value.email,
      password: this.loginForm.value.password

    };


    console.log('Login Data:', loginData);


    // Send login data to Spring Boot
    this.authService.login(loginData).subscribe({

      // SUCCESS
      next: (response: any) => {

        console.log('Login successful:', response);

        this.loginSuccess = true;
        this.errorMessage = '';


        // Go to Dashboard
        this.router.navigate(['/dashboard']);

      },


      // ERROR
      error: (error: any) => {

        console.error('Login error:', error);

        this.loginSuccess = false;

        this.errorMessage = 'Invalid email or password';

      }

    });

  }

}