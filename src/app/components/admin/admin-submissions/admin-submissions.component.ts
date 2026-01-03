import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { FormService, FormSubmissionResponse } from '../../../services/form.service';

@Component({
    selector: 'app-admin-submissions',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, TagModule, DialogModule],
    templateUrl: './admin-submissions.component.html',
    styleUrls: ['./admin-submissions.component.scss']
})
export class AdminSubmissionsComponent implements OnInit {
    private formService = inject(FormService);

    submissions: any[] = [];
    loading = true;
    selectedSubmission: any = null;
    detailDialog = false;

    ngOnInit() {
        this.loadSubmissions();
    }

    loadSubmissions() {
        this.formService.getAllForms().subscribe({
            next: (forms) => {
                this.submissions = forms.map(form => ({
                    id: form.id,
                    type: form.formType,
                    studentName: form.personalInfo?.studentName || 'N/A',
                    parentName: form.personalInfo?.parentName || 'N/A',
                    email: form.personalInfo?.email || 'N/A',
                    phone: form.personalInfo?.phone || 'N/A',
                    course: form.courseSelection?.course || 'N/A',
                    date: new Date(form.created_at).toLocaleDateString(),
                    raw: form
                }));
                this.loading = false;
            },
            error: () => {
                this.loading = false;
            }
        });
    }

    viewDetails(submission: any) {
        this.selectedSubmission = submission.raw;
        this.detailDialog = true;
    }

    exportToCSV() {
        const headers = ['Type', 'Student Name', 'Parent Name', 'Email', 'Phone', 'Course', 'Date'];
        const rows = this.submissions.map(s => [s.type, s.studentName, s.parentName, s.email, s.phone, s.course, s.date]);
        const csv = [headers, ...rows].map(row => row.join(',')).join('\n');

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'submissions.csv';
        a.click();
    }
}
