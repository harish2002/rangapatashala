import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { FormService, FormSubmissionPayload } from '../../../services/form.service';
import { HttpClientModule } from '@angular/common/http';
import { MultiSelectModule } from 'primeng/multiselect';


@Component({
  selector: 'app-demo-session',
  standalone: true,
  templateUrl: './demo-session.html',
  styleUrls: ['./demo-session.scss'],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SelectModule,
    TextareaModule,
    CheckboxModule,
    ButtonModule,
    RouterModule,
    InputTextModule,
    HttpClientModule,
    MultiSelectModule
  ]
})
export class DemoSessionComponent implements OnInit {
  form!: FormGroup;
  selectedCourseType: string = '';
  isSubmitting = false;

  // Course type options for main selection
  courseTypes = [
    { label: 'NEET Preparation', value: 'NEET' },
    { label: 'JEE Mains & Advanced', value: 'JEE' },
    { label: 'Board Excellence Program', value: 'Board Excellence' },
    { label: 'Foundation Program', value: 'Foundation Program' },
    { label: 'Olympiads', value: 'Olympiads' },
    { label: 'Hindi & English Foundation', value: 'Hindi & English Foundation' }
  ];

  // NEET specific courses
  neetCourses = [
    { label: 'NEET Superstar 2.0 - 1 Year Intensive Program for 12th Passed Students', value: 'NEET Superstar 2.0' },
    { label: 'NEET Rolex 2.0 - 2 Year Foundation Program for Class 11 Students', value: 'NEET Rolex 2.0' },
    { label: 'NEET Omega 2.0 - 1 Year Program for Class 12 Students', value: 'NEET Omega 2.0' },
    { label: 'NEET Fast Track 2.0 - 4-6 Month Crash Course', value: 'NEET Fast Track 2.0' }
  ];

  // JEE specific courses
  jeeCourses = [
    { label: 'JEE Superstar 2.0 - 1 Year Intensive Program for 12th Passed Students', value: 'JEE Superstar 2.0' },
    { label: 'JEE Rolex 2.0 - 2 Year Foundation Program for Class 11 Students', value: 'JEE Rolex 2.0' },
    { label: 'JEE Omega 2.0 - 1 Year Program for Class 12 Students', value: 'JEE Omega 2.0' },
    { label: 'JEE Fast Track 2.0 - 4-6 Month Crash Course', value: 'JEE Fast Track 2.0' }
  ];

  // Board grades
  boardGrades = [
    { label: 'Grade 10', value: 'Grade 10' },
    { label: 'Grade 12', value: 'Grade 12' }
  ];

  // Curriculum options for Board
  boardCurriculumOptions = [
    { label: 'CBSE', value: 'CBSE' },
    { label: 'ICSE', value: 'ICSE' },
    { label: 'IGCSE', value: 'IGCSE' },
    { label: 'Cambridge A/AS Level', value: 'Cambridge A/AS Level' },
    { label: 'ISC', value: 'ISC' }
  ];

  // Subject options for Board (multi-select)
  boardSubjects = [
    { label: 'Science (Physics + Chemistry + Biology) - Combo', value: 'Science Combo' },
    { label: 'Mathematics', value: 'Mathematics' },
    { label: 'Physics', value: 'Physics' },
    { label: 'Chemistry', value: 'Chemistry' },
    { label: 'Biology', value: 'Biology' },
    { label: 'Hindi', value: 'Hindi' },
    { label: 'English', value: 'English' },
    { label: 'Social Science - Combo', value: 'Social Science Combo' },
    { label: 'History', value: 'History' },
    { label: 'Geography', value: 'Geography' },
    { label: 'Economics', value: 'Economics' },
    { label: 'Civics', value: 'Civics' },
    { label: 'Psychology', value: 'Psychology' }
  ];

  // Olympiad grades (5-12)
  olympiadGrades = [
    { label: 'Grade 5', value: 'Grade 5' },
    { label: 'Grade 6', value: 'Grade 6' },
    { label: 'Grade 7', value: 'Grade 7' },
    { label: 'Grade 8', value: 'Grade 8' },
    { label: 'Grade 9', value: 'Grade 9' },
    { label: 'Grade 10', value: 'Grade 10' },
    { label: 'Grade 11', value: 'Grade 11' },
    { label: 'Grade 12', value: 'Grade 12' }
  ];

  // Olympiad options (multi-select)
  olympiadOptions = [
    { label: 'NSO - National Science Olympiad', value: 'NSO' },
    { label: 'IMO - International Mathematical Olympiad', value: 'IMO' },
    { label: 'IEO - International English Olympiad', value: 'IEO' },
    { label: 'NTSE - National Talent Search Exam', value: 'NTSE' },
    { label: 'NCO - National Cyber Olympiad', value: 'NCO' },
    { label: 'KVPY - Kishore Vaigyanik Protsahan Yojana', value: 'KVPY' }
  ];

  // Hindi & English courses (multi-select)
  languageCourses = [
    { label: 'English Grammar & Communication', value: 'English Grammar' },
    { label: 'Hindi Foundation', value: 'Hindi Foundation' },
    { label: 'English Literature', value: 'English Literature' },
    { label: 'Hindi Literature', value: 'Hindi Literature' },
    { label: 'Bilingual Combo (Hindi + English)', value: 'Bilingual Combo' }
  ];

  // Foundation grades
  foundationGrades = [
    { label: 'Class 6', value: 'Class 6' },
    { label: 'Class 7', value: 'Class 7' },
    { label: 'Class 8', value: 'Class 8' },
    { label: 'Class 9', value: 'Class 9' },
    { label: 'Class 10', value: 'Class 10' }
  ];

  // Blood group options
  bloodGroups = [
    { label: 'A+', value: 'A+' },
    { label: 'A-', value: 'A-' },
    { label: 'B+', value: 'B+' },
    { label: 'B-', value: 'B-' },
    { label: 'AB+', value: 'AB+' },
    { label: 'AB-', value: 'AB-' },
    { label: 'O+', value: 'O+' },
    { label: 'O-', value: 'O-' }
  ];

  heardAboutUsOptions = [
    { label: 'Google Search', value: 'Google Search' },
    { label: 'Instagram', value: 'Instagram' },
    { label: 'Facebook', value: 'Facebook' },
    { label: 'YouTube', value: 'YouTube' },
    { label: 'WhatsApp', value: 'WhatsApp' },
    { label: 'Friend/Family Referral', value: 'Friend/Family Referral' },
    { label: 'School/Teacher Recommendation', value: 'School/Teacher Recommendation' },
    { label: 'Newspaper/Magazine', value: 'Newspaper/Magazine' },
    { label: 'Other', value: 'Other' }
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private formService: FormService
  ) {
    this.initForm();
  }

  initForm() {
    this.form = this.fb.group({
      // Common fields
      studentName: ['', Validators.required],
      parentName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      whatsappNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      studentAge: [null, [Validators.required, Validators.min(5), Validators.max(25)]],
      schoolName: ['', Validators.required],
      bloodGroup: [''],
      address: ['', Validators.required],
      studentAadhar: ['', [Validators.pattern(/^[0-9]{12}$/)]],
      parentAadhar: ['', [Validators.pattern(/^[0-9]{12}$/)]],

      // Course type
      courseType: ['', Validators.required],

      // NEET/JEE specific
      selectedCourse: [''],

      // Board specific
      grade: [''],
      curriculum: [''],
      subjects: [[]],

      // Olympiad specific
      olympiadGrade: [''],
      olympiads: [[]],

      // Language specific
      languageGrade: [''],
      languageCourses: [[]],

      // Foundation specific
      foundationGrade: [''],

      // Common
      heardAboutUs: [''],
      agree: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['course']) {
        const course = params['course'];
        // Map course name to course type
        if (course.includes('NEET')) {
          this.form.get('courseType')?.setValue('NEET');
          this.selectedCourseType = 'NEET';
        } else if (course.includes('JEE')) {
          this.form.get('courseType')?.setValue('JEE');
          this.selectedCourseType = 'JEE';
        } else if (course.includes('Board')) {
          this.form.get('courseType')?.setValue('Board Excellence');
          this.selectedCourseType = 'Board Excellence';
        } else if (course.includes('Foundation')) {
          this.form.get('courseType')?.setValue('Foundation Program');
          this.selectedCourseType = 'Foundation Program';
        } else if (course.includes('Olympiad')) {
          this.form.get('courseType')?.setValue('Olympiads');
          this.selectedCourseType = 'Olympiads';
        } else if (course.includes('Hindi') || course.includes('English') || course.includes('Language')) {
          this.form.get('courseType')?.setValue('Hindi & English Foundation');
          this.selectedCourseType = 'Hindi & English Foundation';
        }
      }
    });
  }

  onCourseTypeChange(event: any) {
    this.selectedCourseType = event.value;
    // Reset course-specific fields
    this.form.patchValue({
      selectedCourse: '',
      grade: '',
      curriculum: '',
      subjects: [],
      olympiadGrade: '',
      olympiads: [],
      languageGrade: '',
      languageCourses: [],
      foundationGrade: ''
    });
  }

  copyPhoneToWhatsapp() {
    const phone = this.form.get('phone')?.value;
    if (phone) {
      this.form.get('whatsappNumber')?.setValue(phone);
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const firstInvalidControl = this.getFirstInvalidControl();
      if (firstInvalidControl) {
        const invalidElement = document.querySelector(`[formcontrolname="${firstInvalidControl}"]`);
        if (invalidElement) {
          setTimeout(() => {
            invalidElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            (invalidElement as HTMLElement).focus();
          });
        }
      }
      return;
    }

    this.isSubmitting = true;

    const formData = this.form.value;

    // Build course-specific details
    let courseDetails: any = {};
    switch (this.selectedCourseType) {
      case 'NEET':
      case 'JEE':
        courseDetails = { program: formData.selectedCourse };
        break;
      case 'Board Excellence':
        courseDetails = {
          grade: formData.grade,
          curriculum: formData.curriculum,
          subjects: formData.subjects
        };
        break;
      case 'Olympiads':
        courseDetails = {
          grade: formData.olympiadGrade,
          olympiads: formData.olympiads
        };
        break;
      case 'Hindi & English Foundation':
        courseDetails = {
          grade: formData.languageGrade,
          courses: formData.languageCourses
        };
        break;
      case 'Foundation Program':
        courseDetails = {
          grade: formData.foundationGrade
        };
        break;
    }

    const payload: FormSubmissionPayload = {
      formType: 'enrollment',
      personalInfo: {
        studentName: formData.studentName,
        parentName: formData.parentName,
        email: formData.email,
        phone: formData.phone,
        studentAge: formData.studentAge
      },
      courseSelection: {
        course: this.selectedCourseType,
        grade: formData.grade || formData.olympiadGrade || formData.languageGrade || formData.foundationGrade
      },
      enrollmentDetails: {
        whatsappNumber: formData.whatsappNumber,
        schoolName: formData.schoolName,
        bloodGroup: formData.bloodGroup,
        address: formData.address,
        studentAadhar: formData.studentAadhar,
        parentAadhar: formData.parentAadhar,
        courseDetails: courseDetails
      },
      additionalInfo: {
        heardAboutUs: formData.heardAboutUs
      },
      consent: {
        termsAccepted: formData.agree
      }
    };

    this.formService.submitForm(payload).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.router.navigate(['/form-result'], {
          queryParams: { success: 'true', type: 'enrollment' }
        });
      },
      error: (error) => {
        this.isSubmitting = false;
        console.error('Form submission error:', error);
        this.router.navigate(['/form-result'], {
          queryParams: { success: 'false', type: 'enrollment' }
        });
      }
    });
  }

  private getFirstInvalidControl(): string | null {
    const invalidControls = Object.keys(this.form.controls)
      .filter(controlName => this.form.controls[controlName].invalid);
    return invalidControls.length > 0 ? invalidControls[0] : null;
  }

  goBack() {
    this.router.navigate(['/courses']);
  }
}
