import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface EmailNotification {
  type: 'course_registration' | 'contact_form' | 'test_email';
  recipientEmail: string;
  data: any;
}

export interface EmailParams {
  [key: string]: any;
}

export interface FormData {
  personalInfo?: {
    studentName?: string;
    email?: string;
    phone?: string;
  };
  courseSelection?: {
    course?: string;
  };
}

export interface ContactData {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  private readonly SUPABASE_FUNCTION_URL = `${environment.supabaseUrl}/functions/v1/send-mail-gmail-smtp/send-mail`;
  private readonly ADMIN_EMAIL = 'hariprasaath090401@gmail.com'; // Your notification email
  private readonly FROM_EMAIL = 'rangapatashala@gmail.com'; // Gmail account that sends emails

  constructor() {}

  /**
   * Send course registration notification
   */
  sendCourseRegistrationNotification(formData: any): Observable<any> {
    const studentEmail = formData.personalInfo?.email;
    
    if (!studentEmail) {
      throw new Error('Student email is required to send registration notification');
    }

    const params = {
      student: {
        name: formData.personalInfo?.studentName || 'N/A',
        email: studentEmail,
        phone: formData.personalInfo?.phone || 'N/A'
      },
      course: {
        title: formData.courseSelection?.course || 'N/A',
        price: 'Contact for pricing',
        duration: 'Variable'
      },
      date: new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      // Additional information for templates
      formType: (formData as any).formType || 'registration',
      demoPreferences: (formData as any).demoPreferences,
      enrollmentDetails: (formData as any).enrollmentDetails,
      schedulePreferences: (formData as any).schedulePreferences,
      additionalInfo: (formData as any).additionalInfo
    };

    // Send to student email
    return this.sendEmail('course_registration', studentEmail, params);
  }

  /**
   * Send contact form notification
   */
  sendContactFormNotification(contactData: any): Observable<any> {
    const contactEmail = contactData.email;
    
    if (!contactEmail) {
      throw new Error('Contact email is required to send notification');
    }

    const params = {
      name: contactData.name || 'N/A',
      email: contactEmail,
      phone: contactData.phone || 'N/A',
      subject: contactData.subject || 'General Inquiry',
      message: contactData.message || 'No message provided',
      date: new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    // Send to contact form email
    return this.sendEmail('contact_form', contactEmail, params);
  }

  /**
   * Send email using the send-mail-gmail-smtp edge function
   */
  private sendEmail(type: string, to: string, params: EmailParams, subject?: string): Observable<any> {
    const emailPayload = {
      type,
      to,
      subject,
      params
    };

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.supabaseAnonKey}`
    };

    return from(
      fetch(this.SUPABASE_FUNCTION_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify(emailPayload)
      })
    ).pipe(
      map(async (response) => {
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
        }
        return await response.json();
      }),
      map((responsePromise) => responsePromise),
      catchError((error) => {
        console.error('Email sending failed:', error);
        throw error;
      })
    );
  }

  /**
   * Send custom email with specified type and parameters
   */
  sendCustomEmail(type: string, to: string, params: EmailParams, subject?: string): Observable<any> {
    return this.sendEmail(type, to, params, subject);
  }

  /**
   * Send course registration notification to admin
   */
  sendCourseRegistrationToAdmin(formData: any): Observable<any> {
    const params = {
      student: {
        name: formData.personalInfo?.studentName || 'N/A',
        email: formData.personalInfo?.email || 'N/A',
        phone: formData.personalInfo?.phone || 'N/A'
      },
      course: {
        title: formData.courseSelection?.course || 'N/A',
        price: 'Contact for pricing',
        duration: 'Variable'
      },
      date: new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    // Send to admin email for internal notification
    return this.sendEmail('course_registration', this.ADMIN_EMAIL, params);
  }

  /**
   * Send contact form notification to admin
   */
  sendContactFormToAdmin(contactData: any): Observable<any> {
    const params = {
      name: contactData.name || 'N/A',
      email: contactData.email || 'N/A',
      phone: contactData.phone || 'N/A',
      subject: contactData.subject || 'General Inquiry',
      message: contactData.message || 'No message provided',
      date: new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    // Send to admin email for internal notification
    return this.sendEmail('contact_form', this.ADMIN_EMAIL, params);
  }

  /**
   * Test email functionality (for debugging)
   */
  testEmail(): Observable<any> {
    const params = {
      name: 'Test User',
      email: 'test@example.com',
      phone: '+91 12345 67890',
      subject: 'Test Email',
      message: 'This is a test email from your Rangapatashala application.',
      date: new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      application: 'Rangapatashala'
    };

    return this.sendEmail('test_email', this.ADMIN_EMAIL, params, 'Test Email from Rangapatashala');
  }
}
