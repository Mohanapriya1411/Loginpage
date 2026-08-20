import {
  Component,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { ThemeService } from '../services/theme.service';

import { SettingsService } from '../services/settings.service';


@Component({

  selector: 'app-settings',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './settings.html',

  styleUrl: './settings.css'

})


export class Settings implements OnInit {


  // =====================================================
  // ACTIVE SECTION
  // =====================================================

  activeSection = 'profile';


  // =====================================================
  // THEME
  // =====================================================

  selectedTheme = 'green';

  customColor = '#16a34a';


  // =====================================================
  // ADMIN PROFILE
  // =====================================================

  fullName = 'Admin User';

  email = 'admin@example.com';

  phone = '';


  // =====================================================
  // SECURITY
  // =====================================================

  showPasswordForm = false;

  currentPassword = '';

  newPassword = '';

  confirmNewPassword = '';

  passwordError = '';

  passwordSuccess = '';


  // =====================================================
  // NOTIFICATIONS
  // =====================================================

  systemNotifications = true;

  emailNotifications = false;


  // =====================================================
  // INSTITUTE
  // =====================================================

  instituteName = '';

  instituteEmail = '';

  institutePhone = '';

  instituteWebsite = '';

  instituteAddress = '';


  // =====================================================
  // PAGE STATE
  // =====================================================

  loading = false;

  saving = false;

  errorMessage = '';

  successMessage = '';


  // =====================================================
  // CONSTRUCTOR
  // =====================================================

  constructor(

    private settingsService: SettingsService,

    private themeService: ThemeService,

    private router: Router

  ) {}


  // =====================================================
  // PAGE LOAD
  // =====================================================

  ngOnInit(): void {

    this.loadSettings();

  }


  // =====================================================
  // SETTINGS MENU
  // =====================================================

  setSection(section: string): void {

    this.activeSection = section;

    this.errorMessage = '';

    this.successMessage = '';

    this.passwordError = '';

    this.passwordSuccess = '';

  }


  // =====================================================
  // DASHBOARD
  // =====================================================

  goToDashboard(): void {

    this.router.navigate(['/dashboard']);

  }


  // =====================================================
  // LOAD SETTINGS FROM BACKEND
  // =====================================================

  loadSettings(): void {

    this.loading = true;

    this.errorMessage = '';

    this.settingsService
      .getSettings()
      .subscribe({

        next: (settings: any) => {

          console.log(
            'SETTINGS FROM BACKEND:',
            settings
          );


          // =================================================
          // PROFILE
          // =================================================

          this.fullName =
            settings?.fullName ||
            'Admin User';

          this.email =
            settings?.email ||
            'admin@example.com';

          this.phone =
            settings?.phone ||
            '';


          // =================================================
          // APPEARANCE
          // =================================================

          this.selectedTheme =
            settings?.selectedTheme ||
            'green';

          this.customColor =
            settings?.customColor ||
            '#16a34a';


          // =================================================
          // NOTIFICATIONS
          // =================================================

          this.systemNotifications =
            settings?.systemNotifications ??
            true;

          this.emailNotifications =
            settings?.emailNotifications ??
            false;


          // =================================================
          // INSTITUTE
          // =================================================

          this.instituteName =
            settings?.instituteName ||
            '';

          this.instituteEmail =
            settings?.instituteEmail ||
            '';

          this.institutePhone =
            settings?.institutePhone ||
            '';

          this.instituteWebsite =
            settings?.instituteWebsite ||
            '';

          this.instituteAddress =
            settings?.instituteAddress ||
            '';


          // =================================================
          // APPLY THEME
          // =================================================

          this.applyCurrentTheme();


          this.loading = false;

        },


        error: (error: any) => {

          console.error(
            'SETTINGS GET ERROR:',
            error
          );


          this.loading = false;


          this.errorMessage =
            this.getBackendErrorMessage(
              error,
              'Unable to load settings.'
            );

        }

      });

  }


  // =====================================================
  // SELECT PRESET THEME
  // =====================================================

  selectTheme(theme: string): void {

    this.selectedTheme = theme;

    this.errorMessage = '';

    this.successMessage = '';

  }


  // =====================================================
  // SELECT CUSTOM COLOR
  // =====================================================

  selectCustomColor(): void {

    this.selectedTheme = 'custom';

  }


  // =====================================================
  // APPLY CURRENT THEME
  // =====================================================

  private applyCurrentTheme(): void {

    if (
      this.selectedTheme === 'custom'
    ) {

      this.themeService.applyCustomTheme(
        this.customColor
      );

      return;

    }


    this.themeService.applyTheme(
      this.selectedTheme
    );

  }


  // =====================================================
  // SAVE PROFILE
  // =====================================================

  saveProfile(): void {

    this.errorMessage = '';

    this.successMessage = '';


    this.fullName =
      this.fullName.trim();

    this.email =
      this.email.trim();

    this.phone =
      this.phone.trim();


    if (!this.fullName) {

      this.errorMessage =
        'Please enter your full name.';

      return;

    }


    if (!this.email) {

      this.errorMessage =
        'Please enter your email address.';

      return;

    }


    this.saveSettingsToBackend();

  }


  // =====================================================
  // APPLY THEME
  // =====================================================

  applySelectedTheme(): void {

    this.errorMessage = '';

    this.successMessage = '';


    this.applyCurrentTheme();

    this.saveSettingsToBackend();

  }


  // =====================================================
  // SAVE NOTIFICATIONS
  // =====================================================

  saveNotifications(): void {

    this.errorMessage = '';

    this.successMessage = '';

    this.saveSettingsToBackend();

  }


  // =====================================================
  // SAVE INSTITUTE
  // =====================================================

  saveInstitute(): void {

    this.errorMessage = '';

    this.successMessage = '';


    this.instituteName =
      this.instituteName.trim();

    this.instituteEmail =
      this.instituteEmail.trim();

    this.institutePhone =
      this.institutePhone.trim();

    this.instituteWebsite =
      this.instituteWebsite.trim();

    this.instituteAddress =
      this.instituteAddress.trim();


    if (!this.instituteName) {

      this.errorMessage =
        'Please enter institute name.';

      return;

    }


    this.saveSettingsToBackend();

  }


  // =====================================================
  // SAVE ALL SETTINGS TO BACKEND
  // =====================================================

  private saveSettingsToBackend(): void {

    const settings = {

      fullName:
        this.fullName,

      email:
        this.email,

      phone:
        this.phone,

      selectedTheme:
        this.selectedTheme,

      customColor:
        this.customColor,

      systemNotifications:
        this.systemNotifications,

      emailNotifications:
        this.emailNotifications,

      instituteName:
        this.instituteName,

      instituteEmail:
        this.instituteEmail,

      institutePhone:
        this.institutePhone,

      instituteWebsite:
        this.instituteWebsite,

      instituteAddress:
        this.instituteAddress

    };


    console.log(
      'SENDING SETTINGS TO BACKEND:',
      settings
    );


    this.saving = true;

    this.errorMessage = '';

    this.successMessage = '';


    this.settingsService
      .saveSettings(settings)
      .subscribe({

        next: (response: any) => {

          console.log(
            'SETTINGS SAVED:',
            response
          );


          // =================================================
          // UPDATE UI FROM BACKEND RESPONSE
          // =================================================

          this.fullName =
            response?.fullName ||
            this.fullName;

          this.email =
            response?.email ||
            this.email;

          this.phone =
            response?.phone ||
            this.phone;


          this.selectedTheme =
            response?.selectedTheme ||
            this.selectedTheme;

          this.customColor =
            response?.customColor ||
            this.customColor;


          this.systemNotifications =
            response?.systemNotifications ??
            this.systemNotifications;

          this.emailNotifications =
            response?.emailNotifications ??
            this.emailNotifications;


          this.instituteName =
            response?.instituteName ||
            this.instituteName;

          this.instituteEmail =
            response?.instituteEmail ||
            this.instituteEmail;

          this.institutePhone =
            response?.institutePhone ||
            this.institutePhone;

          this.instituteWebsite =
            response?.instituteWebsite ||
            this.instituteWebsite;

          this.instituteAddress =
            response?.instituteAddress ||
            this.instituteAddress;


          // Apply saved theme

          this.applyCurrentTheme();


          this.saving = false;


          this.successMessage =
            'Settings saved successfully.';

        },


        error: (error: any) => {

          console.error(
            'SETTINGS PUT ERROR:',
            error
          );


          this.saving = false;


          this.errorMessage =
            this.getBackendErrorMessage(
              error,
              'Unable to save settings.'
            );

        }

      });

  }


  // =====================================================
  // CHANGE PASSWORD UI
  // =====================================================

  openChangePassword(): void {

    this.showPasswordForm =
      !this.showPasswordForm;


    this.currentPassword = '';

    this.newPassword = '';

    this.confirmNewPassword = '';

    this.passwordError = '';

    this.passwordSuccess = '';

  }


  // =====================================================
  // CHANGE PASSWORD
  // =====================================================

  changePassword(): void {

    this.passwordError = '';

    this.passwordSuccess = '';


    if (!this.currentPassword) {

      this.passwordError =
        'Please enter your current password.';

      return;

    }


    if (!this.newPassword) {

      this.passwordError =
        'Please enter a new password.';

      return;

    }


    if (
      this.newPassword.length < 6
    ) {

      this.passwordError =
        'New password must contain at least 6 characters.';

      return;

    }


    if (
      !this.confirmNewPassword
    ) {

      this.passwordError =
        'Please confirm your new password.';

      return;

    }


    if (
      this.newPassword !==
      this.confirmNewPassword
    ) {

      this.passwordError =
        'New passwords do not match.';

      return;

    }


    /*
     * Actual password update is NOT done here.
     *
     * Your Settings entity has no password field.
     * Password belongs to your login/user backend.
     *
     * We will connect this separately to
     * your existing authentication API.
     */

    this.passwordSuccess =
      'Password validation successful.';

  }


  // =====================================================
  // LOGOUT
  // =====================================================

  logout(): void {

    const confirmed =
      confirm(
        'Are you sure you want to logout?'
      );


    if (!confirmed) {

      return;

    }


    localStorage.removeItem('token');

    localStorage.removeItem('authToken');

    localStorage.removeItem('user');


    this.router.navigate(
      ['/login']
    );

  }


  // =====================================================
  // BACKEND ERROR MESSAGE
  // =====================================================

  private getBackendErrorMessage(
    error: any,
    defaultMessage: string
  ): string {

    console.error(
      'BACKEND ERROR DETAILS:',
      error
    );


    if (
      error?.error?.message
    ) {

      return error.error.message;

    }


    if (
      typeof error?.error === 'string'
    ) {

      return error.error;

    }


    if (
      error?.message
    ) {

      return error.message;

    }


    if (
      error?.status
    ) {

      return `${defaultMessage} (HTTP ${error.status})`;

    }


    return defaultMessage;

  }

}