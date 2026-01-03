import { Injectable } from '@angular/core';
import { Observable, from, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { supabase, TABLES } from '../lib/supabase';

export interface Course {
  id?: string;
  _id?: string; // For compatibility with existing code
  name: string;
  title?: string; // For compatibility
  description: string;
  teacher: string;
  cost: string;
  no_of_enrolled: number;
  noOfEnrolled?: number; // For compatibility
  features: string | string[]; // Can be either format
  batch_size: number;
  batchSize?: number; // For compatibility
  imageUrl: string;
  ratings: number;
  duration: string;
  land_page: boolean;
  landPage?: boolean; // For compatibility
  created_at?: string;
  updated_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  constructor() { }

  getAllCourses(): Observable<Course[]> {
    return from(
      supabase
        .from(TABLES.COURSES)
        .select('*')
    ).pipe(
      map(({ data, error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return data.map(course => this.mapSupabaseResponseToCourse(course));
      }),
      catchError(this.handleError)
    );
  }

  getCourseById(id: string): Observable<Course> {
    return from(
      supabase
        .from(TABLES.COURSES)
        .select('*')
        .eq('id', id)
        .single()
    ).pipe(
      map(({ data, error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return this.mapSupabaseResponseToCourse(data);
      }),
      catchError(this.handleError)
    );
  }

  createCourse(course: Partial<Course>): Observable<Course> {
    const courseData = {
      name: course.name,
      description: course.description,
      teacher: course.teacher,
      cost: course.cost,
      no_of_enrolled: course.no_of_enrolled || 0,
      features: course.features,
      batch_size: course.batch_size,
      imageUrl: course.imageUrl,
      ratings: course.ratings || 0,
      duration: course.duration,
      land_page: course.land_page || false
    };

    return from(
      supabase
        .from(TABLES.COURSES)
        .insert([courseData as any])
        .select()
        .single()
    ).pipe(
      map(({ data, error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return this.mapSupabaseResponseToCourse(data);
      }),
      catchError(this.handleError)
    );
  }

  updateCourse(id: string, course: Partial<Course>): Observable<Course> {
    const courseData: any = {};

    if (course.name !== undefined) courseData.name = course.name;
    if (course.description !== undefined) courseData.description = course.description;
    if (course.teacher !== undefined) courseData.teacher = course.teacher;
    if (course.cost !== undefined) courseData.cost = course.cost;
    if (course.no_of_enrolled !== undefined) courseData.no_of_enrolled = course.no_of_enrolled;
    if (course.features !== undefined) courseData.features = course.features;
    if (course.batch_size !== undefined) courseData.batch_size = course.batch_size;
    if (course.imageUrl !== undefined) courseData.imageUrl = course.imageUrl;
    if (course.ratings !== undefined) courseData.ratings = course.ratings;
    if (course.duration !== undefined) courseData.duration = course.duration;
    if (course.land_page !== undefined) courseData.land_page = course.land_page;

    return from(
      supabase
        .from(TABLES.COURSES)
        .update(courseData as any)
        .eq('id', id)
        .select()
        .single()
    ).pipe(
      map(({ data, error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return this.mapSupabaseResponseToCourse(data);
      }),
      catchError(this.handleError)
    );
  }

  deleteCourse(id: string): Observable<void> {
    return from(
      supabase
        .from(TABLES.COURSES)
        .delete()
        .eq('id', id)
    ).pipe(
      map(({ error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return;
      }),
      catchError(this.handleError)
    );
  }

  getFeaturedCourses(): Observable<Course[]> {
    return from(
      supabase
        .from(TABLES.COURSES)
        .select('*')
        .eq('land_page', true)
        .order('created_at', { ascending: false })
    ).pipe(
      map(({ data, error }) => {
        if (error) {
          throw new Error(error.message);
        }
        return data.map(course => this.mapSupabaseResponseToCourse(course));
      }),
      catchError(this.handleError)
    );
  }

  private mapSupabaseResponseToCourse(data: any): Course {
    // Map local images based on course name
    let imageUrl = data.imageUrl;
    const courseName = (data.name || '').toLowerCase();

    if (courseName.includes('neet')) {
      imageUrl = '/neet.png';
    } else if (courseName.includes('jee')) {
      imageUrl = '/jee.png';
    } else if (courseName.includes('micro') || courseName.includes('batch')) {
      imageUrl = '/micro batches.png';
    } else if (courseName.includes('personal') || courseName.includes('tutoring')) {
      imageUrl = '/personal tutoring.png';
    }

    return {
      id: data.id,
      name: data.name,
      description: data.description,
      teacher: data.teacher,
      cost: data.cost,
      no_of_enrolled: data.no_of_enrolled || 0,
      features: data.features || '',
      batch_size: data.batch_size,
      imageUrl: imageUrl,
      ratings: data.ratings || 0,
      duration: data.duration,
      land_page: data.land_page || false,
      created_at: data.created_at
    };
  }

  private handleError(error: any) {
    let errorMessage = 'An unknown error occurred';

    if (error?.message) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    }

    console.error('Courses Service Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}