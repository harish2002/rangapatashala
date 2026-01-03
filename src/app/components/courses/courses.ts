import { Component, OnInit } from '@angular/core';
import { CourseCardComponent } from './course-card/course-card.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { CoursesService, Course } from '../../services/courses.service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SelectButtonModule } from 'primeng/selectbutton';

interface CourseSection {
  label: string;
  title: string;
  priceHint: string;
  courses: any[];
}

@Component({
  selector: 'app-courses',
  templateUrl: './courses.html',
  styleUrls: ['./courses.scss'],
  standalone: true,
  imports: [CourseCardComponent, CommonModule, FormsModule, ButtonModule, ProgressSpinnerModule, SelectButtonModule],
})
export class CoursesComponent implements OnInit {
  constructor(private router: Router, private coursesService: CoursesService) {}

  courseSections: CourseSection[] = [];
  loading = true;
  error: string | null = null;

  ngOnInit() {
    this.loadCourses();
  }

  loadCourses() {
    this.loading = true;
    this.error = null;

    this.coursesService.getAllCourses().subscribe({
      next: (apiCourses: Course[]) => {
        const transformedCourses = this.transformCourses(apiCourses);
        this.courseSections = this.groupCoursesIntoSections(transformedCourses);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.error = 'Failed to load courses. Please try again later.';
        this.loading = false;
        this.courseSections = [];
      }
    });
  }

  private transformCourses(apiCourses: Course[]): any[] {
    return apiCourses.map(course => ({
      id: course.id || course._id,
      title: course.name,
      description: course.description,
      rating: course.ratings,
      duration: course.duration,
      students: `${course.no_of_enrolled || course.noOfEnrolled || 0}+ students`,
      price: course.cost,
      image: course.imageUrl,
      tags: this.generateTags(course),
      features: course.features || [],
      teacher: course.teacher,
      batchSize: course.batch_size || course.batchSize,
      noOfEnrolled: course.no_of_enrolled || course.noOfEnrolled
    }));
  }

  private generateTags(course: Course): string[] {
    const tags: string[] = [];
    const courseName = course.name.toLowerCase();

    if (courseName.includes('neet') || courseName.includes('jee')) {
      tags.push('Competitive');
    }
    if (courseName.includes('school') || courseName.includes('class')) {
      tags.push('School');
    }
    if (courseName.includes('personal') || courseName.includes('tutoring')) {
      tags.push('1-on-1');
    }
    if (courseName.includes('micro') || courseName.includes('batch')) {
      tags.push('Batch');
    }

    return tags;
  }

  private groupCoursesIntoSections(courses: any[]): CourseSection[] {
    const schoolCourses = courses.filter(c => 
      c.title.toLowerCase().includes('school') || 
      (!c.title.toLowerCase().includes('neet') && !c.title.toLowerCase().includes('jee'))
    );
    
    const competitiveCourses = courses.filter(c => 
      c.title.toLowerCase().includes('neet') || 
      c.title.toLowerCase().includes('jee')
    );

    const sections: CourseSection[] = [];

    if (schoolCourses.length > 0) {
      sections.push({
        label: 'School Programs',
        title: 'Classes 6 to 12',
        priceHint: 'Starting from ₹800/hour',
        courses: schoolCourses
      });
    }

    if (competitiveCourses.length > 0) {
      sections.push({
        label: 'Competitive Exam Programs',
        title: 'NEET & JEE Preparation',
        priceHint: 'Starting from ₹1000/hour',
        courses: competitiveCourses
      });
    }

    return sections;
  }

  onDemo(course: any) {
    this.router.navigate(['/demo-session'], { queryParams: { flow: 'demo', course: course.title } });
  }

  onEnroll(course: any) {
    this.router.navigate(['/demo-session'], { queryParams: { flow: 'enroll', course: course.title } });
  }

  bookDemo() {
    this.router.navigate(['/demo-session']);
  }

  contactCounselor() {
    this.router.navigate(['/contact']);
  }
}
