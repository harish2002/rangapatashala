import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CourseCardComponent } from '../../courses/course-card/course-card.component';
import { ButtonModule } from 'primeng/button';
import { CoursesService, Course } from '../../../services/courses.service';
import { MockCoursesService } from '../../../services/mock-courses.service';

@Component({
  selector: 'app-featured-courses',
  standalone: true,
  imports: [CommonModule, CourseCardComponent, ButtonModule],
  templateUrl: './featured-courses.component.html',
  styleUrls: ['./featured-courses.component.scss']
})
export class FeaturedCoursesComponent implements OnInit {

  allCourses: Course[] = [];
  featuredCourses: Course[] = [];
  loading = true;
  error: string | null = null;
  
  // Expose Array to template
  Array = Array;

  constructor(private router: Router, private coursesService: CoursesService, private mockCoursesService: MockCoursesService) { }

  ngOnInit() {
    this.loadFeaturedCourses();
  }

  loadFeaturedCourses() {
    this.loading = true;
    this.error = null;

    this.coursesService.getAllCourses().subscribe({
      next: (courses) => {
        this.allCourses = courses;
        this.featuredCourses = courses.filter(course => course.land_page === true || course.landPage === true);
        this.loading = false;
      },
      error: (apiError) => {
        console.error('Error loading courses from API:', apiError);
        this.error = 'Failed to load courses. Please try again later.';
        this.loading = false;
      }
    });
    // // First try mock service (for testing), then fallback to real API
    // this.mockCoursesService.getAllCourses().subscribe({
    //   next: (courses) => {
    //     this.allCourses = courses;
    //     // Filter courses where landPage is true
    //     this.featuredCourses = courses.filter(course => course.landPage === true);
    //     this.loading = false;
    //   },
    //   error: (error) => {
    //     console.error('Error loading courses from mock service, trying real API:', error);
    //     // Fallback to real API service

    //   }
    // });
  }


  viewAllCourses() {
    this.router.navigate(['/courses']);
  }

  onDemo(course: Course) {
    this.router.navigate(['/demo-session'], { queryParams: { flow: 'demo', course: course.name } });
  }

  onEnroll(course: Course) {
    this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: course.name } });
  }
}
