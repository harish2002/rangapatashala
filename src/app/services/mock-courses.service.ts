import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Course } from './courses.service';

@Injectable({
  providedIn: 'root'
})
export class MockCoursesService {
  private mockCourses: Course[] = [
    {
      no_of_enrolled: 450,
      noOfEnrolled: 450,
      features: ["Biology", "Chemistry", "Physics", "Medical Entrance"],
      batch_size: 60,
      batchSize: 60,
      imageUrl: "/neet.png",
      ratings: 4.8,
      duration: "1-2 Years",
      land_page: true,
      landPage: true,
      _id: "68a4d79907f31931801be5bd",
      id: "68a4d79907f31931801be5bd",
      name: "NEET Preparation",
      title: "NEET Preparation",
      description: "Comprehensive preparation for medical college entrance with Biology, Chemistry, and Physics.",
      teacher: "Dr. Sharma",
      cost: "₹15000"
    },
    {
      no_of_enrolled: 520,
      noOfEnrolled: 520,
      features: ["Physics", "Chemistry", "Mathematics", "Engineering Entrance"],
      batch_size: 80,
      batchSize: 80,
      imageUrl: "/jee.png",
      ratings: 4.9,
      duration: "1-2 Years",
      land_page: true,
      landPage: true,
      _id: "68a4d79907f31931801be5be",
      id: "68a4d79907f31931801be5be",
      name: "JEE Mains Preparation",
      title: "JEE Mains Preparation",
      description: "Master Physics, Chemistry, and Mathematics with our proven methodology for top engineering institutions.",
      teacher: "Prof. Kumar",
      cost: "₹12000"
    },
    {
      no_of_enrolled: 320,
      noOfEnrolled: 320,
      features: ["Math", "Science", "English", "Social Science"],
      batch_size: 120,
      batchSize: 120,
      imageUrl: "/micro batches.png",
      ratings: 4.7,
      duration: "1 Year",
      land_page: true,
      landPage: true,
      _id: "68a4d79907f31931801be5bf",
      id: "68a4d79907f31931801be5bf",
      name: "Micro Batches",
      title: "Micro Batches",
      description: "Small group sessions with personalized attention for focused learning and better results.",
      teacher: "Expert Team",
      cost: "₹10000"
    },
    {
      no_of_enrolled: 280,
      noOfEnrolled: 280,
      features: ["Math", "Science", "English", "Social Science"],
      batch_size: 100,
      batchSize: 100,
      imageUrl: "/personal tutoring.png",
      ratings: 4.9,
      duration: "Flexible",
      land_page: true,
      landPage: true,
      _id: "68a4d79907f31931801be5c0",
      id: "68a4d79907f31931801be5c0",
      name: "Personal Tutoring",
      title: "Personal Tutoring",
      description: "One-on-one personalized tutoring sessions tailored to your learning pace and goals.",
      teacher: "Top Educators",
      cost: "₹15000"
    }
  ];

  getAllCourses(): Observable<Course[]> {
    // Simulate API delay
    return of(this.mockCourses).pipe(delay(1000));
  }

  getCourseById(id: string): Observable<Course> {
    const course = this.mockCourses.find(c => c._id === id || c.id === id);
    if (course) {
      return of(course).pipe(delay(500));
    }
    throw new Error('Course not found');
  }

  getFeaturedCourses(): Observable<Course[]> {
    const featuredCourses = this.mockCourses.filter(course => course.land_page === true || course.landPage === true);
    return of(featuredCourses).pipe(delay(1000));
  }

  summa = { "type": "contact_form", "to": "hariprasaath090401@gmail.com", "params": { "name": "R r", "email": "hariprasaath090401@gmail.com", "phone": "09629818031", "subject": "Board Exam Tutoring", "message": "dfsd", "date": "Saturday 20 September, 2025 at 01:45 pm" } }
}