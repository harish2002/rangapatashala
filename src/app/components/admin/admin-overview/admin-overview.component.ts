import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ChartModule } from 'primeng/chart';
import { CoursesService } from '../../../services/courses.service';
import { FormService } from '../../../services/form.service';

interface StatCard {
    label: string;
    value: number | string;
    icon: string;
    trend?: string;
    trendUp?: boolean;
    color: string;
}

@Component({
    selector: 'app-admin-overview',
    standalone: true,
    imports: [CommonModule, RouterLink, CardModule, ButtonModule, ChartModule],
    templateUrl: './admin-overview.component.html',
    styleUrls: ['./admin-overview.component.scss']
})
export class AdminOverviewComponent implements OnInit {
    private coursesService = inject(CoursesService);
    private formService = inject(FormService);

    stats: StatCard[] = [];
    recentSubmissions: any[] = [];
    loading = true;

    // Chart data
    chartData: any;
    chartOptions: any;

    // Current date for header
    currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    ngOnInit() {
        this.loadStats();
        this.loadRecentSubmissions();
        this.initChart();
    }

    async loadStats() {
        this.stats = [
            { label: 'Total Courses', value: 0, icon: 'pi-book', color: '#86A819' },
            { label: 'Demo Requests', value: 0, icon: 'pi-calendar', trend: '+12%', trendUp: true, color: '#3B82F6' },
            { label: 'Enrollments', value: 0, icon: 'pi-user-plus', trend: '+8%', trendUp: true, color: '#8B5CF6' },
            { label: 'Active Users', value: 0, icon: 'pi-users', color: '#F59E0B' }
        ];

        // Load actual data
        this.coursesService.getAllCourses().subscribe({
            next: (courses) => {
                this.stats[0].value = courses.length;
            }
        });

        this.formService.getAllForms().subscribe({
            next: (forms) => {
                const demos = forms.filter(f => f.formType === 'demo').length;
                const enrollments = forms.filter(f => f.formType === 'enrollment').length;
                this.stats[1].value = demos;
                this.stats[2].value = enrollments;
                this.loading = false;
            }
        });
    }

    loadRecentSubmissions() {
        this.formService.getAllForms().subscribe({
            next: (forms) => {
                this.recentSubmissions = forms.slice(0, 5).map(form => ({
                    id: form.id,
                    name: form.personalInfo?.studentName || 'Unknown',
                    email: form.personalInfo?.email || '',
                    type: form.formType,
                    course: form.courseSelection?.course || 'N/A',
                    date: new Date(form.created_at).toLocaleDateString()
                }));
            }
        });
    }

    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);

        this.chartData = {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Demo Requests',
                    data: [12, 19, 15, 25, 22, 30],
                    fill: true,
                    backgroundColor: 'rgba(134, 168, 25, 0.1)',
                    borderColor: '#86A819',
                    tension: 0.4
                },
                {
                    label: 'Enrollments',
                    data: [5, 8, 7, 12, 15, 18],
                    fill: true,
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    borderColor: '#8B5CF6',
                    tension: 0.4
                }
            ]
        };

        this.chartOptions = {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: documentStyle.getPropertyValue('--surface-border')
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        };
    }
}
