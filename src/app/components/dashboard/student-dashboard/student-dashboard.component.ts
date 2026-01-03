import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { AuthService } from '../../../services/auth.service';

interface EnrolledCourse {
    id: string;
    title: string;
    progress: number;
    nextLesson: string;
    instructor: string;
}

interface Achievement {
    id: string;
    title: string;
    icon: string;
    earned: boolean;
    description: string;
}

@Component({
    selector: 'app-student-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        CardModule,
        ButtonModule,
        ProgressBarModule
    ],
    template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <div class="welcome-section">
          <h1>Welcome back, {{ authService.displayName() }}! 👋</h1>
          <p class="text-color-secondary">Ready to continue your learning journey?</p>
        </div>
        <div class="stats-row">
          <div class="stat-card">
            <i class="pi pi-fire stat-icon"></i>
            <div class="stat-content">
              <span class="stat-value">{{ streak }}</span>
              <span class="stat-label">Day Streak</span>
            </div>
          </div>
          <div class="stat-card">
            <i class="pi pi-star stat-icon"></i>
            <div class="stat-content">
              <span class="stat-value">{{ points }}</span>
              <span class="stat-label">Points</span>
            </div>
          </div>
          <div class="stat-card">
            <i class="pi pi-book stat-icon"></i>
            <div class="stat-content">
              <span class="stat-value">{{ enrolledCourses.length }}</span>
              <span class="stat-label">Courses</span>
            </div>
          </div>
        </div>
      </div>

      <div class="dashboard-content">
        <section class="courses-section">
          <h2>My Courses</h2>
          <div class="courses-grid" *ngIf="enrolledCourses.length > 0">
            <div class="course-card" *ngFor="let course of enrolledCourses">
              <div class="course-header">
                <h3>{{ course.title }}</h3>
                <span class="instructor">{{ course.instructor }}</span>
              </div>
              <div class="course-progress">
                <p-progressBar [value]="course.progress" [showValue]="true"></p-progressBar>
              </div>
              <div class="course-footer">
                <span class="next-lesson">Next: {{ course.nextLesson }}</span>
                <button pButton label="Continue" class="p-button-sm"></button>
              </div>
            </div>
          </div>
          <div class="empty-state" *ngIf="enrolledCourses.length === 0">
            <i class="pi pi-book"></i>
            <p>You haven't enrolled in any courses yet.</p>
            <button pButton label="Browse Courses" routerLink="/courses"></button>
          </div>
        </section>

        <section class="achievements-section">
          <h2>Achievements</h2>
          <div class="achievements-grid">
            <div class="achievement-card" *ngFor="let achievement of achievements" 
                 [class.earned]="achievement.earned">
              <i [class]="'pi ' + achievement.icon"></i>
              <span class="achievement-title">{{ achievement.title }}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,
    styles: [`
    .dashboard-container {
      padding: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .dashboard-header {
      margin-bottom: 2rem;
    }
    .welcome-section h1 {
      margin: 0 0 0.5rem;
      font-size: 2rem;
    }
    .stats-row {
      display: flex;
      gap: 1rem;
      margin-top: 1.5rem;
      flex-wrap: wrap;
    }
    .stat-card {
      background: var(--surface-card);
      padding: 1.25rem;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 1rem;
      border: 1px solid var(--surface-border);
      min-width: 150px;
    }
    .stat-icon {
      font-size: 1.5rem;
      color: var(--primary-color);
    }
    .stat-content {
      display: flex;
      flex-direction: column;
    }
    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
    }
    .stat-label {
      font-size: 0.85rem;
      color: var(--text-color-secondary);
    }
    .dashboard-content {
      display: grid;
      gap: 2rem;
    }
    .courses-section h2, .achievements-section h2 {
      margin-bottom: 1rem;
    }
    .courses-grid {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    }
    .course-card {
      background: var(--surface-card);
      padding: 1.5rem;
      border-radius: 12px;
      border: 1px solid var(--surface-border);
    }
    .course-header h3 {
      margin: 0 0 0.25rem;
    }
    .instructor {
      font-size: 0.85rem;
      color: var(--text-color-secondary);
    }
    .course-progress {
      margin: 1rem 0;
    }
    .course-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .next-lesson {
      font-size: 0.85rem;
      color: var(--text-color-secondary);
    }
    .empty-state {
      text-align: center;
      padding: 3rem;
      background: var(--surface-card);
      border-radius: 12px;
      border: 1px solid var(--surface-border);
    }
    .empty-state i {
      font-size: 3rem;
      color: var(--text-color-secondary);
      margin-bottom: 1rem;
    }
    .achievements-grid {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .achievement-card {
      background: var(--surface-card);
      padding: 1rem;
      border-radius: 12px;
      text-align: center;
      min-width: 100px;
      opacity: 0.5;
      border: 1px solid var(--surface-border);
    }
    .achievement-card.earned {
      opacity: 1;
      border-color: var(--primary-color);
    }
    .achievement-card i {
      font-size: 2rem;
      color: var(--primary-color);
      display: block;
      margin-bottom: 0.5rem;
    }
    .achievement-title {
      font-size: 0.8rem;
    }
  `]
})
export class StudentDashboardComponent implements OnInit {
    streak = 7;
    points = 1250;

    enrolledCourses: EnrolledCourse[] = [
        {
            id: '1',
            title: 'NEET Preparation',
            progress: 45,
            nextLesson: 'Biology - Cell Division',
            instructor: 'Dr. Sharma'
        },
        {
            id: '2',
            title: 'JEE Mains Preparation',
            progress: 30,
            nextLesson: 'Physics - Mechanics',
            instructor: 'Prof. Kumar'
        }
    ];

    achievements: Achievement[] = [
        { id: '1', title: 'First Login', icon: 'pi-star', earned: true, description: 'Welcome aboard!' },
        { id: '2', title: 'Week Streak', icon: 'pi-fire', earned: true, description: '7 day streak' },
        { id: '3', title: 'Quiz Master', icon: 'pi-check-circle', earned: false, description: 'Complete 10 quizzes' },
        { id: '4', title: 'Bookworm', icon: 'pi-book', earned: false, description: 'Study 100 hours' }
    ];

    constructor(public authService: AuthService) { }

    ngOnInit() { }
}
