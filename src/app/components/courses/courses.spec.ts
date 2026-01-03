import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { CoursesComponent } from './courses';
import { CoursesService, Course } from '../../services/courses.service';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('CoursesComponent', () => {
  let component: CoursesComponent;
  let fixture: ComponentFixture<CoursesComponent>;
  let mockCoursesService: jasmine.SpyObj<CoursesService>;
  let mockRouter: jasmine.SpyObj<Router>;

  const mockCourses: Course[] = [
    {
      _id: '1',
      name: 'NEET Preparation',
      description: 'Comprehensive NEET preparation',
      teacher: 'Dr. Sharma',
      cost: '₹15000',
      noOfEnrolled: 450,
      features: ['Biology', 'Chemistry', 'Physics'],
      batchSize: 60,
      imageUrl: 'https://example.com/neet.jpg',
      ratings: 4.8,
      duration: '1-2 Years',
      landPage: true,
      __v: 0
    },
    {
      _id: '2',
      name: 'JEE Preparation',
      description: 'Comprehensive JEE preparation',
      teacher: 'Prof. Kumar',
      cost: '₹12000',
      noOfEnrolled: 520,
      features: ['Physics', 'Chemistry', 'Mathematics'],
      batchSize: 80,
      imageUrl: 'https://example.com/jee.jpg',
      ratings: 4.9,
      duration: '1-2 Years',
      landPage: true,
      __v: 0
    }
  ];

  beforeEach(async () => {
    const coursesServiceSpy = jasmine.createSpyObj('CoursesService', ['getAllCourses']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [CoursesComponent, NoopAnimationsModule],
      providers: [
        { provide: CoursesService, useValue: coursesServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CoursesComponent);
    component = fixture.componentInstance;
    mockCoursesService = TestBed.inject(CoursesService) as jasmine.SpyObj<CoursesService>;
    mockRouter = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load courses on init', () => {
    mockCoursesService.getAllCourses.and.returnValue(of(mockCourses));

    component.ngOnInit();

    expect(mockCoursesService.getAllCourses).toHaveBeenCalled();
    expect(component.loading).toBeFalse();
    expect(component.courses.length).toBe(2);
    expect(component.courses[0].title).toBe('NEET Preparation');
    expect(component.courses[0].students).toBe('450+ students');
  });

  it('should handle error when loading courses', () => {
    const errorMessage = 'Network error';
    mockCoursesService.getAllCourses.and.returnValue(throwError(() => new Error(errorMessage)));

    component.ngOnInit();

    expect(component.loading).toBeFalse();
    expect(component.error).toBe('Failed to load courses. Please try again later.');
    expect(component.courses.length).toBe(0);
  });

  it('should transform course data correctly', () => {
    mockCoursesService.getAllCourses.and.returnValue(of(mockCourses));

    component.ngOnInit();

    const transformedCourse = component.courses[0];
    expect(transformedCourse.id).toBe('1');
    expect(transformedCourse.title).toBe('NEET Preparation');
    expect(transformedCourse.rating).toBe(4.8);
    expect(transformedCourse.teacher).toBe('Dr. Sharma');
    expect(transformedCourse.tags).toContain('Competitive');
  });

  it('should navigate on demo button click', () => {
    const course = { title: 'NEET Preparation' };
    
    component.onDemo(course);

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/demo-session'], { 
      queryParams: { flow: 'demo', course: 'NEET Preparation' } 
    });
  });

  it('should navigate on enroll button click', () => {
    const course = { title: 'JEE Preparation' };
    
    component.onEnroll(course);

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/demo-session'], { 
      queryParams: { flow: 'enroll', course: 'JEE Preparation' } 
    });
  });

  it('should generate appropriate tags for courses', () => {
    const neetCourse: Course = { ...mockCourses[0], name: 'NEET Advanced' };
    const foundationCourse: Course = { ...mockCourses[0], name: 'Class 10 Foundation' };
    
    // Test NEET course tagging
    mockCoursesService.getAllCourses.and.returnValue(of([neetCourse]));
    component.ngOnInit();
    expect(component.courses[0].tags).toContain('Competitive');

    // Test Foundation course tagging
    mockCoursesService.getAllCourses.and.returnValue(of([foundationCourse]));
    component.loadCourses();
    expect(component.courses[0].tags).toContain('Foundation');
  });
});