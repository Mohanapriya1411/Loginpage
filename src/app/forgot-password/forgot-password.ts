import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';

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
  selector: 'app-forgot-password',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl: './forgot-password.html',

  styleUrl: './forgot-password.css'
})
export class ForgotPassword {

  // =====================================================
  // PAGE STATE
  // =====================================================

  step = 1;

  loading = false;

  successMessage = '';

  errorMessage = '';

  email = '';


  // =====================================================
  // STEP 1 - EMAIL FORM
  // =====================================================

  emailForm = new FormGroup({

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ])

  });


  // =====================================================
  // STEP 2 - OTP FORM
  // =====================================================

  otpForm = new FormGroup({

    otp: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{6}$/)
    ])

  });


  // =====================================================
  // STEP 3 - PASSWORD FORM
  // =====================================================

  passwordForm = new FormGroup({

    newPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  });


  // =====================================================
  // CONSTRUCTOR
  // =====================================================

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}


  // =====================================================
  // STEP 1
  // SEND OTP
  // =====================================================

  sendOtp(): void {

    console.log('================================');
    console.log('SEND OTP BUTTON CLICKED');
    console.log('================================');


    // Clear old messages

    this.clearMessages();


    // Check form

    if (this.emailForm.invalid) {

      console.log('Email form is invalid');

      this.emailForm.markAllAsTouched();

      return;
    }


    // Get email

    const enteredEmail =
      this.emailForm.value.email
        ?.trim()
        .toLowerCase();


    // Check email

    if (!enteredEmail) {

      this.errorMessage =
        'Please enter your email address.';

      this.cdr.detectChanges();

      return;
    }


    // Prevent duplicate request

    if (this.loading) {

      console.log('Request already running');

      return;
    }


    // Save email

    this.email = enteredEmail;


    // Start loading

    this.loading = true;

    this.cdr.detectChanges();


    console.log(
      'Sending OTP to:',
      this.email
    );


    console.log(
      'Current step:',
      this.step
    );


    // =================================================
    // API CALL
    // =================================================

    this.authService
      .sendOtp(this.email)
      .subscribe({

        // =============================================
        // SUCCESS
        // =============================================

        next: (response: any) => {

          console.log('================================');
          console.log('OTP API SUCCESS');
          console.log('Response:', response);
          console.log('================================');


          // Stop loading

          this.loading = false;


          // Move to OTP step

          this.step = 2;


          // Success message

          this.successMessage =
            'OTP generated successfully.';


          this.errorMessage = '';


          console.log(
            'Loading:',
            this.loading
          );


          console.log(
            'New step:',
            this.step
          );


          // Force Angular UI update

          this.cdr.detectChanges();

        },


        // =============================================
        // ERROR
        // =============================================

        error: (error: any) => {

          console.error(
            '================================'
          );

          console.error(
            'SEND OTP ERROR'
          );

          console.error(
            error
          );

          console.error(
            '================================'
          );


          // Stop loading

          this.loading = false;


          // Email not registered

          if (error.status === 404) {

            this.errorMessage =
              'Email is not registered.';

          }


          // Bad request

          else if (error.status === 400) {

            this.errorMessage =
              typeof error.error === 'string'
                ? error.error
                : 'Please enter a valid email address.';

          }


          // Server error

          else if (error.status === 500) {

            this.errorMessage =
              'Server error. Please try again later.';

          }


          // Other error

          else {

            this.errorMessage =
              'Unable to generate OTP. Please try again.';

          }


          // Force Angular UI update

          this.cdr.detectChanges();

        }

      });

  }


  // =====================================================
  // STEP 2
  // VERIFY OTP
  // =====================================================

  verifyOtp(): void {

    console.log('================================');
    console.log('VERIFY OTP BUTTON CLICKED');
    console.log('================================');


    // Clear messages

    this.clearMessages();


    // Validate OTP form

    if (this.otpForm.invalid) {

      console.log('OTP form is invalid');

      this.otpForm.markAllAsTouched();

      return;
    }


    // Get OTP

    const enteredOtp =
      this.otpForm.value.otp?.trim();


    // Check OTP

    if (!enteredOtp) {

      this.errorMessage =
        'Please enter the OTP.';

      this.cdr.detectChanges();

      return;
    }


    // Prevent duplicate request

    if (this.loading) {

      return;
    }


    this.loading = true;

    this.cdr.detectChanges();


    console.log(
      'Email:',
      this.email
    );


    console.log(
      'OTP:',
      enteredOtp
    );


    // =================================================
    // API CALL
    // =================================================

    this.authService
      .verifyOtp(
        this.email,
        enteredOtp
      )
      .subscribe({

        // =============================================
        // SUCCESS
        // =============================================

        next: (response: any) => {

          console.log(
            '================================'
          );

          console.log(
            'OTP VERIFICATION SUCCESS'
          );

          console.log(
            'Response:',
            response
          );

          console.log(
            '================================'
          );


          // Stop loading

          this.loading = false;


          // Move to password step

          this.step = 3;


          // Success message

          this.successMessage =
            'OTP verified successfully.';


          this.errorMessage = '';


          console.log(
            'New step:',
            this.step
          );


          // Force Angular UI update

          this.cdr.detectChanges();

        },


        // =============================================
        // ERROR
        // =============================================

        error: (error: any) => {

          console.error(
            'Verify OTP Error:',
            error
          );


          this.loading = false;


          if (error.status === 400) {

            this.errorMessage =
              typeof error.error === 'string'
                ? error.error
                : 'Invalid or expired OTP.';

          }

          else {

            this.errorMessage =
              'Unable to verify OTP. Please try again.';

          }


          // Force Angular UI update

          this.cdr.detectChanges();

        }

      });

  }


  // =====================================================
  // STEP 3
  // RESET PASSWORD
  // =====================================================

  resetPassword(): void {

    console.log('================================');
    console.log('RESET PASSWORD BUTTON CLICKED');
    console.log('================================');


    // Clear messages

    this.clearMessages();


    // Validate form

    if (this.passwordForm.invalid) {

      console.log(
        'Password form is invalid'
      );

      this.passwordForm.markAllAsTouched();

      return;
    }


    // Get new password

    const newPassword =
      this.passwordForm.value.newPassword || '';


    // Get confirm password

    const confirmPassword =
      this.passwordForm.value.confirmPassword || '';


    // Check password match

    if (newPassword !== confirmPassword) {

      this.errorMessage =
        'Passwords do not match.';

      this.cdr.detectChanges();

      return;
    }


    // Prevent duplicate request

    if (this.loading) {

      return;
    }


    this.loading = true;

    this.cdr.detectChanges();


    console.log(
      'Resetting password for:',
      this.email
    );


    // =================================================
    // API CALL
    // =================================================

    this.authService
      .resetPassword(
        this.email,
        newPassword
      )
      .subscribe({

        // =============================================
        // SUCCESS
        // =============================================

        next: (response: any) => {

          console.log(
            '================================'
          );

          console.log(
            'PASSWORD RESET SUCCESS'
          );

          console.log(
            'Response:',
            response
          );

          console.log(
            '================================'
          );


          // Stop loading

          this.loading = false;


          // Success message

          this.successMessage =
            'Password reset successfully.';


          this.errorMessage = '';


          // Force Angular UI update

          this.cdr.detectChanges();


          // Go to login

          setTimeout(() => {

            this.router.navigate([
              '/login'
            ]);

          }, 1500);

        },


        // =============================================
        // ERROR
        // =============================================

        error: (error: any) => {

          console.error(
            'Reset Password Error:',
            error
          );


          this.loading = false;


          if (error.status === 400) {

            this.errorMessage =
              typeof error.error === 'string'
                ? error.error
                : 'Please verify the OTP first.';

          }


          else if (error.status === 404) {

            this.errorMessage =
              'User not found.';

          }


          else {

            this.errorMessage =
              'Unable to reset password. Please try again.';

          }


          // Force Angular UI update

          this.cdr.detectChanges();

        }

      });

  }


  // =====================================================
  // CLEAR MESSAGES
  // =====================================================

  clearMessages(): void {

    this.successMessage = '';

    this.errorMessage = '';

  }


  // =====================================================
  // GO BACK
  // =====================================================

  goBack(): void {

    this.clearMessages();


    // OTP → Email

    if (this.step === 2) {

      this.step = 1;

      this.otpForm.reset();

      console.log(
        'Back to Email step'
      );

    }


    // Password → OTP

    else if (this.step === 3) {

      this.step = 2;

      this.passwordForm.reset();

      console.log(
        'Back to OTP step'
      );

    }


    // Force Angular UI update

    this.cdr.detectChanges();

  }

}