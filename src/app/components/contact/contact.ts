import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { FormsModule, NgForm } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { EmailService } from '../../services/email.service';


@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss'],
  standalone: true,
  imports: [
    CommonModule,
    InputTextModule, 
    ButtonModule, 
    FormsModule, 
    CardModule,  
    TextareaModule, 
    CheckboxModule,
    SelectModule
  ]
})
export class ContactComponent {
  
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  constructor(private emailService: EmailService) {}
  
  supportCards = [
    {
      title: 'Phone Support',
      icon: 'pi-phone',
      description: 'Speak directly with our education counselors',
      detail: '<a href="tel:7358895387"><strong>7358895387</strong></a><br><a href="tel:7358657802"><strong>7358657802</strong></a><br><a href="tel:9080621964"><strong>9080621964</strong></a>',
      subDetail: 'Mon-Fri 9:00 AM - 8:00 PM IST',
      buttonLabel: 'Call Now'
    },
    {
      title: 'Email Support',
      icon: 'pi-envelope',
      description: 'Get detailed responses to your queries',
      detail: '<a href="mailto:rangapatashala@gmail.com"><strong>rangapatashala@gmail.com</strong></a>',
      subDetail: 'Response within 24 hours',
      buttonLabel: 'Send Email'
    },
    // {
    //   title: 'Live Chat',
    //   icon: 'pi-comment',
    //   description: 'Instant support for quick questions',
    //   detail: 'Available on website',
    //   subDetail: 'Mon-Fri 9:00 AM - 6:00 PM IST',
    //   buttonLabel: 'Start Chat'
    // },
    // {
    //   title: 'Book Consultation',
    //   icon: 'pi-calendar',
    //   description: 'Free 1-on-1 career guidance session',
    //   detail: '30-minute session',
    //   subDetail: 'Flexible scheduling',
    //   buttonLabel: 'Book Now'
    // }
  ];

  courses = [
    { label: 'NEET Crash Course', value: 'neet-crash' },
    { label: 'JEE Advanced Prep', value: 'jee-advanced' },
    { label: 'Board Exam Tutoring', value: 'board-exam' },
    { label: 'Other Inquiry', value: 'other' }
  ];

  onSubmit(form: NgForm) {
    if (form.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      this.submitSuccess = false;
      this.submitError = false;

      // Prepare contact data
      const contactData = {
        name: `${form.value.firstName} ${form.value.lastName}`,
        email: form.value.email,
        phone: form.value.phone || 'Not provided',
        subject: form.value.interest ? this.getCourseName(form.value.interest) : 'General Inquiry',
        message: form.value.message,
        wantsUpdates: form.value.updates || false
      };

      // Send email notification
      this.emailService.sendContactFormNotification(contactData).subscribe({
        next: (result) => {
          console.log('Contact form email sent:', result);
          this.isSubmitting = false;
          this.submitSuccess = true;
          form.resetForm();
          
          // Hide success message after 5 seconds
          setTimeout(() => {
            this.submitSuccess = false;
          }, 5000);
        },
        error: (error) => {
          console.error('Contact form submission failed:', error);
          this.isSubmitting = false;
          this.submitError = true;
          
          // Hide error message after 5 seconds
          setTimeout(() => {
            this.submitError = false;
          }, 5000);
        }
      });
    }
  }

  private getCourseName(value: string): string {
    const course = this.courses.find(c => c.value === value);
    return course ? course.label : value;
  }
}
