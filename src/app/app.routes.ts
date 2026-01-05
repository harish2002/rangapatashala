import { Routes } from '@angular/router';
import { HomeComponent } from './components/landing-components/home/home';
import { DemoSessionComponent } from './components/landing-components/demo-session/demo-session';
import { CoursesComponent } from './components/courses/courses';
import { ContactComponent } from './components/contact/contact';
import { FormResultComponent } from './components/form-result/form-result';
import { SupabaseTestComponent } from './components/supabase-test/supabase-test.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { authGuard, adminGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        data: { animation: 'HomePage' }
    },
    {
        path: 'demo-session',
        component: DemoSessionComponent,
        data: { animation: 'DemoPage' }
    },
    {
        path: 'courses',
        component: CoursesComponent,
        data: { animation: 'CoursesPage' }
    },
    {
        path: 'students-hub',
        loadComponent: () => import('./components/students-hub/students-hub').then(m => m.StudentsHubComponent),
        data: { animation: 'StudentsHubPage' }
    },
    {
        path: 'courses/neet',
        loadComponent: () => import('./components/course-details/neet-details/neet-details.component').then(m => m.NeetDetailsComponent),
        data: { animation: 'NeetDetailsPage' }
    },
    {
        path: 'courses/jee',
        loadComponent: () => import('./components/course-details/jee-details/jee-details.component').then(m => m.JeeDetailsComponent),
        data: { animation: 'JeeDetailsPage' }
    },
    {
        path: 'courses/foundation',
        loadComponent: () => import('./components/course-details/foundation-details/foundation-details.component').then(m => m.FoundationDetailsComponent),
        data: { animation: 'FoundationDetailsPage' }
    },
    {
        path: 'courses/board',
        loadComponent: () => import('./components/course-details/board-details/board-details.component').then(m => m.BoardDetailsComponent),
        data: { animation: 'BoardDetailsPage' }
    },
    {
        path: 'courses/languages',
        loadComponent: () => import('./components/course-details/language-details/language-details.component').then(m => m.LanguageDetailsComponent),
        data: { animation: 'LanguageDetailsPage' }
    },
    {
        path: 'courses/olympiads',
        loadComponent: () => import('./components/course-details/olympiad-details/olympiad-details.component').then(m => m.OlympiadDetailsComponent),
        data: { animation: 'OlympiadDetailsPage' }
    },
    {
        path: 'contact',
        component: ContactComponent,
        data: { animation: 'ContactPage' }
    },
    {
        path: 'form-result',
        component: FormResultComponent,
        data: { animation: 'ResultPage' }
    },
    {
        path: 'supabase-test',
        component: SupabaseTestComponent,
        data: { animation: 'TestPage' }
    },
    // Auth routes
    {
        path: 'login',
        component: LoginComponent,
        canActivate: [guestGuard],
        data: { animation: 'LoginPage' }
    },
    {
        path: 'register',
        component: RegisterComponent,
        canActivate: [guestGuard],
        data: { animation: 'RegisterPage' }
    },
    // Protected routes - lazy loaded
    {
        path: 'dashboard',
        loadComponent: () => import('./components/dashboard/student-dashboard/student-dashboard.component').then(m => m.StudentDashboardComponent),
        canActivate: [authGuard],
        data: { animation: 'DashboardPage' }
    },
    // Admin routes - lazy loaded
    {
        path: 'admin',
        loadChildren: () => import('./components/admin/admin.routes').then(m => m.ADMIN_ROUTES),
        canActivate: [adminGuard]
    }
];
