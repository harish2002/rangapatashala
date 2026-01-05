import { Injectable } from '@angular/core';
import { Observable, from, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { supabase, TABLES } from '../lib/supabase';
import { EmailService } from './email.service';

export interface FormSubmissionPayload {
  formType: 'demo' | 'enrollment';
  personalInfo: {
    studentName: string;
    parentName: string;
    email: string;
    phone: string;
    studentAge?: number;
  };
  courseSelection: {
    course: string;
    grade?: string;
  };
  demoPreferences?: {
    preferredDate?: string;
    preferredTime?: string;
    topicsOfInterest?: string;
  };
  enrollmentDetails?: {
    preferredStartDate?: string;
    courseDuration?: string;
    batchPreference?: string;
    previousLearning?: string;
    // New fields
    whatsappNumber?: string;
    schoolName?: string;
    bloodGroup?: string;
    address?: string;
    studentAadhar?: string;
    parentAadhar?: string;
    courseDetails?: any;
  };
  schedulePreferences?: {
    preferredDays?: string[];
    preferredTimeSlots?: string;
  };
  additionalInfo?: {
    goals?: string;
    specialRequirements?: string;
    heardAboutUs?: string;
  };
  consent: {
    termsAccepted: boolean;
  };
}

export interface FormSubmissionResponse {
  id: string;
  formType: any;
  created_at: string;
  updatedAt: string;
  personalInfo: any;
  courseSelection: any;
  demoPreferences?: any;
  enrollmentDetails?: any;
  schedulePreferences?: any;
  additionalInfo?: any;
  consent: any;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FormService {
  constructor(private emailService: EmailService) { }

  submitForm(payload: FormSubmissionPayload): Observable<FormSubmissionResponse> {
    return from(
      supabase
        .from(TABLES.FORMS)
        .insert([{
          formType: payload.formType,
          personalInfo: payload.personalInfo,
          courseSelection: payload.courseSelection,
          demoPreferences: payload.demoPreferences,
          enrollmentDetails: payload.enrollmentDetails,
          schedulePreferences: payload.schedulePreferences,
          additionalInfo: payload.additionalInfo,
          consent: payload.consent,
          updatedAt: new Date().toISOString()
        } as any])
        .select()
        .single()
    ).pipe(
      switchMap(({ data, error }) => {
        if (error) {
          throw new Error(error.message);
        }

        // Send email notification
        const formResponse = this.mapSupabaseResponseToFormResponse(data);

        return this.emailService.sendCourseRegistrationNotification(payload).pipe(
          map((emailResult) => {
            console.log('Email notification sent:', emailResult);
            return formResponse;
          }),
          catchError((emailError) => {
            console.warn('Email notification failed, but form submission succeeded:', emailError);
            // Return the form response even if email fails
            return from([formResponse]);
          })
        );
      }),
      catchError(this.handleError)
    );
  }

  getFormById(id: string): Observable<FormSubmissionResponse> {
    return from(
      supabase
        .from(TABLES.FORMS)
        .select('*')
        .eq('id', id)
        .single()
    ).pipe(
      map(({ data, error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return this.mapSupabaseResponseToFormResponse(data);
      }),
      catchError(this.handleError)
    );
  }

  getAllForms(): Observable<FormSubmissionResponse[]> {
    return from(
      supabase
        .from(TABLES.FORMS)
        .select('*')
        .order('created_at', { ascending: false })
    ).pipe(
      map(({ data, error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return data.map(item => this.mapSupabaseResponseToFormResponse(item));
      }),
      catchError(this.handleError)
    );
  }

  private mapSupabaseResponseToFormResponse(data: any): FormSubmissionResponse {
    return {
      id: data.id,
      formType: data.formType,
      created_at: data.created_at,
      updatedAt: data.updatedAt,
      personalInfo: data.personalInfo,
      courseSelection: data.courseSelection,
      demoPreferences: data.demoPreferences,
      enrollmentDetails: data.enrollmentDetails,
      schedulePreferences: data.schedulePreferences,
      additionalInfo: data.additionalInfo,
      consent: data.consent
    };
  }

  private handleError(error: any) {
    let errorMessage = 'An unknown error occurred';

    if (error?.message) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    }

    console.error('Form Service Error:', error);
    return throwError(() => ({ error: { message: errorMessage } }));
  }
}
