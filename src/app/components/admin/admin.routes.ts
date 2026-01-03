import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
        children: [
            { path: '', redirectTo: 'overview', pathMatch: 'full' },
            {
                path: 'overview',
                loadComponent: () => import('./admin-overview/admin-overview.component').then(m => m.AdminOverviewComponent)
            },
            {
                path: 'courses',
                loadComponent: () => import('./admin-courses/admin-courses.component').then(m => m.AdminCoursesComponent)
            },
            {
                path: 'submissions',
                loadComponent: () => import('./admin-submissions/admin-submissions.component').then(m => m.AdminSubmissionsComponent)
            },
            {
                path: 'testimonials',
                loadComponent: () => import('./admin-testimonials/admin-testimonials.component').then(m => m.AdminTestimonialsComponent)
            },
            {
                path: 'users',
                loadComponent: () => import('./admin-users/admin-users.component').then(m => m.AdminUsersComponent)
            }
        ]
    }
];
