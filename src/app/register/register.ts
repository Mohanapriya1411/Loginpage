import { Component } from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import { AuthService } from '../services/auth';


@Component({
  selector: 'app-register',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl: './register.html',
  styleUrl: './register.css'
})


export class Register {

  // Success message
  registerSuccess = false;

  // Error message
  errorMessage = '';


  constructor(
    private authService: AuthService,
    private router: Router
  ) {}


  // Register Form
  registerForm = new FormGroup({

    name: new FormControl('', [
      Validators.required
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  });


  // Register
  register() {

    // Clear previous messages
    this.registerSuccess = false;
    this.errorMessage = '';


    // Check validation
    if (this.registerForm.invalid) {

      this.registerForm.markAllAsTouched();

      return;
    }


    // Get form values
    const name = this.registerForm.value.name;
    const email = this.registerForm.value.email;
    const password = this.registerForm.value.password;
    const confirmPassword = this.registerForm.value.confirmPassword;


    // Check password match
    if (password !== confirmPassword) {

      this.errorMessage = 'Passwords do not match';

      return;
    }


    // Data to send backend
    const user = {

      name: name,
      email: email,
      password: password

    };


    console.log('Register Data:', user);


    // Send data to Spring Boot
    this.authService.register(user).subscribe({

      next: (response: any) => {

        console.log('Registration successful:', response);

        this.registerSuccess = true;

        this.registerForm.reset();

        // Open Login page after successful registration
        this.router.navigate(['/login']);

      },


      error: (error: any) => {

        console.error('Registration error:', error);

        this.registerSuccess = false;


        if (error.status === 400) {

          this.errorMessage = 'Email already registered';

        } else {

          this.errorMessage =
            'Something went wrong. Please try again.';

        }

      }

    });

  }

}