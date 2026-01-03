import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { CheckboxModule } from 'primeng/checkbox';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { FormService, FormSubmissionPayload } from '../../../services/form.service';
import { HttpClientModule } from '@angular/common/http';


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
    DatePickerModule,
    TextareaModule,
    CheckboxModule,
    ButtonModule,
    RouterModule,
    InputTextModule,
    HttpClientModule
  ]
})
export class DemoSessionComponent implements OnInit {
  form!: FormGroup;
  selectedFlow: 'demo' | 'enroll' = 'demo';
  demoDate?: Date;
  startDate?: Date;
  selectedCourse?: string;
  selectedTimeSlot?: string;
  selectedDuration?: string;
  
  // Form submission state
  isSubmitting = false;

  courses = [
    { label: 'NEET Preparation', value: 'NEET Preparation' },
    { label: 'JEE Mains Preparation', value: 'JEE Mains Preparation' },
    { label: 'Class 10th Board Preparation', value: 'Class 10th Board Preparation' }
  ];

  timeSlots = [
    { label: '9:00 AM - 10:00 AM', value: 'Morning' },
    { label: '11:00 AM - 12:00 PM', value: 'Late Morning' },
    { label: '4:00 PM - 5:00 PM', value: 'Evening' }
  ];

  durationOptions = [
    { label: '3 months', value: '3 months' },
    { label: '6 months', value: '6 months' },
    { label: '1 year', value: '1 year' }
  ];

  batchOptions = [
    { label: 'One-on-One', value: 'One-on-One' },
    { label: 'Small Group', value: 'Small Group' },
    { label: 'Regular Batch', value: 'Regular Batch' }
  ];

  heardAboutUsOptions = [
    { label: 'Google Search', value: 'Google Search' },
    { label: 'Instagram Ad', value: 'Instagram Ad' },
    { label: 'Facebook Ad', value: 'Facebook Ad' },
    { label: 'Word of Mouth', value: 'Word of Mouth' },
    { label: 'Other', value: 'Other' }
  ];

  preferredDays = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ];

  constructor(
    private fb: FormBuilder, 
    private route: ActivatedRoute,
    private router: Router,
    private formService: FormService
  ) {
    this.form = this.fb.group({
      studentName: ['', Validators.required],
      parentName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9()+\-\s]*$/)]],
      age: [null, [Validators.min(3), Validators.max(25)]],
      course: [null, Validators.required],
      grade: [''],
      demoDate: [null],
      timeSlot: [''],
      topics: [''],
      startDate: [null],
      duration: [''],
      batchPreference: [''],
      previousExperience: [''],
      preferredDays: [[]],
      goals: [''],
      requirements: [''],
      heardAboutUs: [''],
      agree: [false, Validators.requiredTrue]
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['flow']) {
        this.selectedFlow = params['flow'];
      }
      if (params['course']) {
        this.form.get('course')?.setValue(params['course']);
      }
    });
  }

  toggleDay(day: string) {
    const selected: string[] = [...this.form.get('preferredDays')!.value];
    const idx = selected.indexOf(day);
    if (idx > -1) selected.splice(idx, 1); else selected.push(day);
    this.form.get('preferredDays')!.setValue(selected);
  }

  isDaySelected(day: string): boolean {
    return (this.form.get('preferredDays')!.value as string[]).includes(day);
  }

  selectFlow(flow: 'demo' | 'enroll') {
    this.selectedFlow = flow;
    this.resetSubmissionState();
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      
      // Find the first invalid control
      const firstInvalidControl = this.getFirstInvalidControl();
      
      if (firstInvalidControl) {
        // Scroll to the first invalid control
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

    // Create the payload according to the backend model structure
    const payload: FormSubmissionPayload = {
      formType: this.selectedFlow === 'enroll' ? 'enrollment' : 'demo',
      personalInfo: {
        studentName: this.form.value.studentName,
        parentName: this.form.value.parentName,
        email: this.form.value.email,
        phone: this.form.value.phone,
        studentAge: this.form.value.age
      },
      courseSelection: {
        course: this.form.value.course,
        grade: this.form.value.grade
      },
      enrollmentDetails: {
        preferredStartDate: this.selectedFlow === 'enroll' ? this.form.value.startDate?.toISOString() : undefined,
        courseDuration: this.form.value.duration || undefined,
        batchPreference: this.form.value.batchPreference || undefined,
        previousLearning: this.form.value.previousExperience || undefined
      },
      schedulePreferences: {
        preferredDays: this.form.value.preferredDays?.length > 0 ? this.form.value.preferredDays : undefined,
        preferredTimeSlots: this.form.value.timeSlot || undefined
      },
      additionalInfo: {
        goals: this.form.value.goals || undefined,
        specialRequirements: this.form.value.requirements || undefined,
        heardAboutUs: this.form.value.heardAboutUs || undefined
      },
      consent: {
        termsAccepted: this.form.value.agree
      }
    };

    // Add demo-specific details if it's a demo session
    if (this.selectedFlow === 'demo') {
      payload.demoPreferences = {
        preferredDate: this.form.value.demoDate?.toISOString(),
        preferredTime: this.form.value.timeSlot,
        topicsOfInterest: this.form.value.topics
      };
    }

    // Submit the form
    this.formService.submitForm(payload).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        console.log('Form submitted successfully:', response);
        
        // Navigate to success page
        this.router.navigate(['/form-result'], {
          queryParams: {
            success: 'true',
            type: this.selectedFlow === 'enroll' ? 'enrollment' : 'demo'
          }
        });
      },
      error: (error) => {
        this.isSubmitting = false;
        console.error('Form submission error:', error);
        
        // Navigate to failure page
        this.router.navigate(['/form-result'], {
          queryParams: {
            success: 'false',
            type: this.selectedFlow === 'enroll' ? 'enrollment' : 'demo'
          }
        });
      }
    });
  }
  
  /**
   * Returns the name of the first invalid control in the form
   */
  private getFirstInvalidControl(): string | null {
    const invalidControls = Object.keys(this.form.controls)
      .filter(controlName => this.form.controls[controlName].invalid);
    
    return invalidControls.length > 0 ? invalidControls[0] : null;
  }

  /**
   * Reset form submission states
   */
  resetSubmissionState() {
    this.isSubmitting = false;
  }
}


