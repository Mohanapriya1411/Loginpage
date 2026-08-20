import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  Router,
  RouterLink
} from '@angular/router';

import { StudentService } from '../services/student.service';


@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})


export class Dashboard implements OnInit {

  // =====================================================
  // STUDENTS
  // =====================================================

  students: any[] = [];


  // =====================================================
  // COUNTS
  // =====================================================

  totalStudents = 0;

  activeStudents = 0;

  inactiveStudents = 0;


  // =====================================================
  // PAGE STATE
  // =====================================================

  loading = false;

  errorMessage = '';


  // =====================================================
  // CONSTRUCTOR
  // =====================================================

  constructor(
    private studentService: StudentService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}


  // =====================================================
  // PAGE LOAD
  // =====================================================

  ngOnInit(): void {

    console.log('==============================');
    console.log('DASHBOARD LOADED');
    console.log('==============================');

    this.loadStudents();

  }


  // =====================================================
  // LOAD STUDENTS FROM BACKEND
  // =====================================================

  loadStudents(): void {

    console.log(
      'Dashboard: Loading students...'
    );

    this.loading = true;

    this.errorMessage = '';


    this.studentService
      .getStudents()
      .subscribe({

        // =================================================
        // SUCCESS
        // =================================================

        next: (response: any[]) => {

          console.log(
            'Dashboard API Response:',
            response
          );


          if (Array.isArray(response)) {

            this.students = response;

          } else {

            this.students = [];

          }


          // =================================================
          // TOTAL STUDENTS
          // =================================================

          this.totalStudents =
            this.students.length;


          // =================================================
          // ACTIVE STUDENTS
          // =================================================

          this.activeStudents =
            this.students.filter(
              student =>
                String(student.status)
                  .toLowerCase() === 'active'
            ).length;


          // =================================================
          // INACTIVE STUDENTS
          // =================================================

          this.inactiveStudents =
            this.students.filter(
              student =>
                String(student.status)
                  .toLowerCase() === 'inactive'
            ).length;


          this.loading = false;


          console.log(
            'Total Students:',
            this.totalStudents
          );

          console.log(
            'Active Students:',
            this.activeStudents
          );

          console.log(
            'Inactive Students:',
            this.inactiveStudents
          );


          // Update UI

          this.cdr.detectChanges();

        },


        // =================================================
        // ERROR
        // =================================================

        error: (error: any) => {

          console.error(
            'Dashboard Student API Error:',
            error
          );


          this.students = [];

          this.totalStudents = 0;

          this.activeStudents = 0;

          this.inactiveStudents = 0;

          this.loading = false;


          this.errorMessage =
            'Unable to load student details.';


          this.cdr.detectChanges();

        }

      });

  }


  // =====================================================
  // VIEW ALL STUDENTS
  // =====================================================

  viewAllStudents(): void {

    this.router.navigate([
      '/student'
    ]);

  }


  // =====================================================
  // ADD STUDENT
  // =====================================================

  openAddStudent(): void {

    console.log(
      'Opening Add Student form...'
    );


    this.router.navigate(
      ['/student'],
      {
        queryParams: {
          action: 'add'
        }
      }
    );

  }


  // =====================================================
  // LOGOUT
  // =====================================================

  logout(): void {

    localStorage.removeItem('user');

    this.router.navigate([
      '/login'
    ]);

  }

}