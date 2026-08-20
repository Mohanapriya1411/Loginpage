import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  RouterLink
} from '@angular/router';

import {
  StudentService
} from '../services/student.service';

import jsPDF from 'jspdf';

import autoTable from 'jspdf-autotable';

import * as XLSX from 'xlsx';


@Component({
  selector: 'app-reports',
  standalone: true,

  imports: [
    RouterLink
  ],

  templateUrl: './reports.html',
  styleUrl: './reports.css'
})


export class Reports implements OnInit {


  // =====================================================
  // STUDENTS
  // =====================================================

  students: any[] = [];


  // =====================================================
  // SUMMARY
  // =====================================================

  totalStudents = 0;

  activeStudents = 0;

  inactiveStudents = 0;


  // =====================================================
  // GENDER
  // =====================================================

  maleStudents = 0;

  femaleStudents = 0;

  otherStudents = 0;


  // =====================================================
  // COURSE
  // =====================================================

  courseReports: any[] = [];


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
    private cdr: ChangeDetectorRef
  ) {}


  // =====================================================
  // INIT
  // =====================================================

  ngOnInit(): void {

    console.log(
      'Reports page loaded'
    );

    this.loadStudents();

  }


  // =====================================================
  // LOAD STUDENTS
  // =====================================================

  loadStudents(): void {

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
            'Reports API Response:',
            response
          );


          if (Array.isArray(response)) {

            this.students = response;

          } else {

            this.students = [];

          }


          // Calculate reports

          this.calculateSummary();

          this.calculateGenderReport();

          this.calculateCourseReport();


          this.loading = false;


          this.cdr.detectChanges();

        },


        // =================================================
        // ERROR
        // =================================================

        error: (error: any) => {

          console.error(
            'Reports API Error:',
            error
          );


          this.students = [];

          this.totalStudents = 0;

          this.activeStudents = 0;

          this.inactiveStudents = 0;

          this.maleStudents = 0;

          this.femaleStudents = 0;

          this.otherStudents = 0;

          this.courseReports = [];

          this.loading = false;


          this.errorMessage =
            'Unable to load student reports.';


          this.cdr.detectChanges();

        }

      });

  }


  // =====================================================
  // SUMMARY REPORT
  // =====================================================

  calculateSummary(): void {

    this.totalStudents =
      this.students.length;


    this.activeStudents =
      this.students.filter(
        student =>
          String(student.status)
            .toLowerCase() === 'active'
      ).length;


    this.inactiveStudents =
      this.students.filter(
        student =>
          String(student.status)
            .toLowerCase() === 'inactive'
      ).length;

  }


  // =====================================================
  // GENDER REPORT
  // =====================================================

  calculateGenderReport(): void {

    this.maleStudents =
      this.students.filter(
        student =>
          String(student.gender)
            .toLowerCase() === 'male'
      ).length;


    this.femaleStudents =
      this.students.filter(
        student =>
          String(student.gender)
            .toLowerCase() === 'female'
      ).length;


    this.otherStudents =
      this.students.filter(
        student => {

          const gender =
            String(student.gender)
              .toLowerCase()
              .trim();


          return (
            gender !== 'male' &&
            gender !== 'female'
          );

        }
      ).length;

  }


  // =====================================================
  // COURSE REPORT
  // =====================================================

  calculateCourseReport(): void {

    const courseMap:
      { [key: string]: number } = {};


    this.students.forEach(
      student => {

        const course =
          String(
            student.course || 'Unknown'
          ).trim();


        if (!courseMap[course]) {

          courseMap[course] = 0;

        }


        courseMap[course]++;

      }
    );


    this.courseReports =
      Object.keys(courseMap).map(
        course => {

          const count =
            courseMap[course];


          const percentage =
            this.totalStudents > 0
              ? Math.round(
                  (count /
                    this.totalStudents) *
                  100
                )
              : 0;


          return {

            name: course,

            count: count,

            percentage: percentage

          };

        }
      );


    // Highest count first

    this.courseReports.sort(
      (a, b) =>
        b.count - a.count
    );

  }


  // =====================================================
  // EXPORT PDF
  // =====================================================

  exportPDF(): void {

    if (this.students.length === 0) {

      alert(
        'No student data available to export.'
      );

      return;

    }


    const pdf =
      new jsPDF('landscape');


    // TITLE

    pdf.setFontSize(18);

    pdf.text(
      'Student Management System',
      14,
      15
    );


    pdf.setFontSize(13);

    pdf.text(
      'Student Details Report',
      14,
      23
    );


    // SUMMARY

    pdf.setFontSize(10);

    pdf.text(
      `Total Students: ${this.totalStudents}`,
      14,
      32
    );

    pdf.text(
      `Active: ${this.activeStudents}`,
      80,
      32
    );

    pdf.text(
      `Inactive: ${this.inactiveStudents}`,
      130,
      32
    );


    // TABLE DATA

    const tableData =
      this.students.map(
        student => [

          student.id ?? '',

          student.name ?? '',

          student.email ?? '',

          student.phone ?? '',

          student.course ?? '',

          student.gender ?? '',

          student.status ?? ''

        ]
      );


    // TABLE

    autoTable(pdf, {

      startY: 40,

      head: [[
        'ID',
        'Student',
        'Email',
        'Phone',
        'Course',
        'Gender',
        'Status'
      ]],

      body: tableData,

      theme: 'grid',

      styles: {
        fontSize: 9
      },

      headStyles: {
        fontSize: 9
      }

    });


    // DOWNLOAD

    pdf.save(
      'student-report.pdf'
    );

  }


  // =====================================================
  // EXPORT EXCEL
  // =====================================================

  exportExcel(): void {

    if (this.students.length === 0) {

      alert(
        'No student data available to export.'
      );

      return;

    }


    // Prepare Excel data

    const excelData =
      this.students.map(
        student => ({

          ID:
            student.id,

          'Student Name':
            student.name,

          Email:
            student.email,

          Phone:
            student.phone,

          Course:
            student.course,

          Gender:
            student.gender,

          Address:
            student.address,

          Status:
            student.status

        })
      );


    // Create worksheet

    const worksheet =
      XLSX.utils.json_to_sheet(
        excelData
      );


    // Create workbook

    const workbook =
      XLSX.utils.book_new();


    // Add worksheet

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Students'
    );


    // Download

    XLSX.writeFile(
      workbook,
      'student-report.xlsx'
    );

  }
  // =====================================================
// PRINT REPORT
// =====================================================

printReport(): void {

  if (this.students.length === 0) {

    alert('No student data available to print.');

    return;

  }

  window.print();

}

}