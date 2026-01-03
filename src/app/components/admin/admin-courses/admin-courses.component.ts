import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';
import { TagModule } from 'primeng/tag';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { CoursesService, Course } from '../../../services/courses.service';

@Component({
    selector: 'app-admin-courses',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        DialogModule,
        InputTextModule,
        TextareaModule,
        SelectModule,
        InputNumberModule,
        CheckboxModule,
        TagModule,
        ConfirmDialogModule,
        ToastModule
    ],
    providers: [ConfirmationService, MessageService],
    templateUrl: './admin-courses.component.html',
    styleUrls: ['./admin-courses.component.scss']
})
export class AdminCoursesComponent implements OnInit {
    private coursesService = inject(CoursesService);
    private confirmationService = inject(ConfirmationService);
    private messageService = inject(MessageService);

    courses: Course[] = [];
    loading = true;

    // Dialog
    courseDialog = false;
    isEditing = false;
    selectedCourse: Partial<Course> = {};

    ngOnInit() {
        this.loadCourses();
    }

    loadCourses() {
        this.loading = true;
        this.coursesService.getAllCourses().subscribe({
            next: (courses) => {
                this.courses = courses;
                this.loading = false;
            },
            error: (error) => {
                console.error('Error loading courses:', error);
                this.loading = false;
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load courses' });
            }
        });
    }

    openNewCourse() {
        this.selectedCourse = {
            name: '',
            description: '',
            teacher: '',
            cost: '',
            no_of_enrolled: 0,
            features: '',
            batch_size: 10,
            imageUrl: '',
            ratings: 0,
            duration: '',
            land_page: false
        };
        this.isEditing = false;
        this.courseDialog = true;
    }

    editCourse(course: Course) {
        this.selectedCourse = { ...course };
        this.isEditing = true;
        this.courseDialog = true;
    }

    deleteCourse(course: Course) {
        this.confirmationService.confirm({
            message: `Are you sure you want to delete "${course.name}"?`,
            header: 'Confirm Delete',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                if (course.id) {
                    this.coursesService.deleteCourse(course.id).subscribe({
                        next: () => {
                            this.courses = this.courses.filter(c => c.id !== course.id);
                            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Course deleted' });
                        },
                        error: () => {
                            this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to delete course' });
                        }
                    });
                }
            }
        });
    }

    saveCourse() {
        if (this.isEditing && this.selectedCourse.id) {
            this.coursesService.updateCourse(this.selectedCourse.id, this.selectedCourse).subscribe({
                next: (updated) => {
                    const index = this.courses.findIndex(c => c.id === updated.id);
                    if (index >= 0) {
                        this.courses[index] = updated;
                    }
                    this.courseDialog = false;
                    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Course updated' });
                },
                error: () => {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to update course' });
                }
            });
        } else {
            this.coursesService.createCourse(this.selectedCourse).subscribe({
                next: (created) => {
                    this.courses.push(created);
                    this.courseDialog = false;
                    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Course created' });
                },
                error: () => {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to create course' });
                }
            });
        }
    }

    hideDialog() {
        this.courseDialog = false;
    }
}
