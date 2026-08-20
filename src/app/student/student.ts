import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { StudentService } from '../services/student.service';


@Component({

  selector: 'app-student',

  standalone: true,

  imports: [
    ReactiveFormsModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './student.html',

  styleUrl: './student.css'

})


export class Student implements OnInit {


  students: any[] = [];

  searchText = '';

  showForm = false;

  isEditMode = false;

  editStudentId: number | null = null;

  viewStudent = false;

  selectedStudent: any = null;

  loading = false;

  saving = false;

  deleting = false;

  successMessage = '';

  errorMessage = '';


  studentForm = new FormGroup({

    name: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.pattern('^[a-zA-Z ]+$')
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    phone: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{10}$')
    ]),

    course: new FormControl('', [
      Validators.required
    ]),

    gender: new FormControl('', [
      Validators.required
    ]),

    address: new FormControl('', [
      Validators.required
    ]),

    status: new FormControl('Active', [
      Validators.required
    ])

  });


  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    this.loadStudents();

  }


  loadStudents(): void {

    this.loading = true;

    this.studentService
      .getStudents()
      .subscribe({

        next: (response: any[]) => {

          this.students =
            Array.isArray(response)
              ? response
              : [];

          this.loading = false;

          this.cdr.detectChanges();

        },

        error: (error: any) => {

          console.error(
            'Student API error:',
            error
          );

          this.students = [];

          this.loading = false;

          this.errorMessage =
            'Unable to load student details.';

          this.cdr.detectChanges();

        }

      });

  }


  // =====================================================
  // ADD FORM
  // =====================================================

  openAddForm(): void {

    this.showForm = true;

    this.isEditMode = false;

    this.editStudentId = null;

    this.successMessage = '';

    this.errorMessage = '';

    this.resetForm();

  }


  closeForm(): void {

    this.showForm = false;

    this.isEditMode = false;

    this.editStudentId = null;

    this.resetForm();

    this.errorMessage = '';

  }


  private resetForm(): void {

    this.studentForm.reset({

      name: '',
      email: '',
      phone: '',
      course: '',
      gender: '',
      address: '',
      status: 'Active'

    });

  }


  // =====================================================
  // SAVE / UPDATE
  // =====================================================

  saveStudent(): void {

    this.successMessage = '';

    this.errorMessage = '';


    if (this.studentForm.invalid) {

      this.studentForm.markAllAsTouched();

      return;

    }


    const student = {

      name: this.studentForm.value.name,

      email: this.studentForm.value.email,

      phone: this.studentForm.value.phone,

      course: this.studentForm.value.course,

      gender: this.studentForm.value.gender,

      address: this.studentForm.value.address,

      status: this.studentForm.value.status

    };


    // Duplicate check

    const nameExists =
      this.students.some(
        s =>
          s.name?.trim().toLowerCase() ===
            student.name?.trim().toLowerCase() &&
          s.id !== this.editStudentId
      );


    const emailExists =
      this.students.some(
        s =>
          s.email?.trim().toLowerCase() ===
            student.email?.trim().toLowerCase() &&
          s.id !== this.editStudentId
      );


    const phoneExists =
      this.students.some(
        s =>
          String(s.phone).trim() ===
            String(student.phone).trim() &&
          s.id !== this.editStudentId
      );


    if (nameExists) {

      this.errorMessage =
        'Student name already exists.';

      return;

    }


    if (emailExists) {

      this.errorMessage =
        'Email already exists.';

      return;

    }


    if (phoneExists) {

      this.errorMessage =
        'Phone number already exists.';

      return;

    }


    this.saving = true;


    // UPDATE

    if (
      this.isEditMode &&
      this.editStudentId !== null
    ) {

      this.studentService
        .updateStudent(
          this.editStudentId,
          student
        )
        .subscribe({

          next: () => {

            this.saving = false;

            this.successMessage =
              'Student updated successfully.';

            this.closeForm();

            this.loadStudents();

          },

          error: (error: any) => {

            console.error(
              'Update error:',
              error
            );

            this.saving = false;

            this.errorMessage =
              error?.error?.message ||
              'Unable to update student.';

          }

        });

      return;

    }


    // ADD

    this.studentService
      .addStudent(student)
      .subscribe({

        next: () => {

          this.saving = false;

          this.successMessage =
            'Student added successfully.';

          this.closeForm();

          this.loadStudents();

        },

        error: (error: any) => {

          console.error(
            'Add error:',
            error
          );

          this.saving = false;

          this.errorMessage =
            error?.status === 409
              ? 'Duplicate entry already exists.'
              : 'Unable to add student.';

        }

      });

  }


  // =====================================================
  // EDIT
  // =====================================================

  editStudent(index: number): void {

    const student =
      this.filteredStudents[index];

    if (!student) {
      return;
    }


    this.showForm = true;

    this.isEditMode = true;

    this.editStudentId = student.id;

    this.successMessage = '';

    this.errorMessage = '';


    this.studentForm.patchValue({

      name: student.name,

      email: student.email,

      phone: student.phone,

      course: student.course,

      gender: student.gender,

      address: student.address,

      status: student.status

    });

  }


  editStudentFromView(): void {

    if (!this.selectedStudent) {
      return;
    }


    const student =
      this.selectedStudent;


    this.closeStudentDetails();


    this.showForm = true;

    this.isEditMode = true;

    this.editStudentId = student.id;


    this.studentForm.patchValue({

      name: student.name,

      email: student.email,

      phone: student.phone,

      course: student.course,

      gender: student.gender,

      address: student.address,

      status: student.status

    });

  }


  // =====================================================
  // VIEW
  // =====================================================

  viewStudentDetails(index: number): void {

    const student =
      this.filteredStudents[index];

    if (!student) {
      return;
    }

    this.selectedStudent = student;

    this.viewStudent = true;

  }


  closeStudentDetails(): void {

    this.viewStudent = false;

    this.selectedStudent = null;

  }


  cancelEdit(): void {

    this.closeForm();

  }


  // =====================================================
  // DELETE
  // =====================================================

  deleteStudent(index: number): void {

    const student =
      this.filteredStudents[index];

    if (!student) {
      return;
    }


    const confirmed =
      confirm(
        `Are you sure you want to delete ${student.name}?`
      );


    if (!confirmed) {
      return;
    }


    this.deleting = true;


    this.studentService
      .deleteStudent(student.id)
      .subscribe({

        next: () => {

          this.deleting = false;

          this.successMessage =
            'Student deleted successfully.';

          this.loadStudents();

        },

        error: (error: any) => {

          console.error(
            'Delete error:',
            error
          );

          this.deleting = false;

          this.errorMessage =
            'Unable to delete student.';

        }

      });

  }


  // =====================================================
  // SEARCH
  // =====================================================

  get filteredStudents(): any[] {

    const search =
      this.searchText
        .trim()
        .toLowerCase();


    if (!search) {

      return this.students;

    }


    return this.students.filter(
      student =>

        String(student.name)
          .toLowerCase()
          .includes(search)

        ||

        String(student.email)
          .toLowerCase()
          .includes(search)

        ||

        String(student.phone)
          .includes(search)

        ||

        String(student.course)
          .toLowerCase()
          .includes(search)

        ||

        String(student.status)
          .toLowerCase()
          .includes(search)

    );

  }

}