import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/auth';


  constructor(
    private http: HttpClient
  ) {}


  // =====================================================
  // REGISTER
  // =====================================================

  register(user: any): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/register`,
      user
    );

  }


  // =====================================================
  // LOGIN
  // =====================================================

  login(user: any): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/login`,
      user
    );

  }


  // =====================================================
  // SEND OTP
  // =====================================================

  sendOtp(email: string): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/send-otp`,
      {
        email: email
      }
    );

  }


  // =====================================================
  // VERIFY OTP
  // =====================================================

  verifyOtp(
    email: string,
    otp: string
  ): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/verify-otp`,
      {
        email: email,
        otp: otp
      }
    );

  }


  // =====================================================
  // RESET PASSWORD
  // =====================================================

  resetPassword(
    email: string,
    newPassword: string
  ): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/reset-password`,
      {
        email: email,
        newPassword: newPassword
      }
    );

  }

}