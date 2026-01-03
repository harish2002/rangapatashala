import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { AuthService } from '../../../services/auth.service';

interface MenuItem {
    label: string;
    icon: string;
    route: string;
}

@Component({
    selector: 'app-admin-layout',
    standalone: true,
    imports: [
        CommonModule,
        RouterOutlet,
        RouterLink,
        RouterLinkActive,
        ButtonModule,
        RippleModule,
        AvatarModule
    ],
    templateUrl: './admin-layout.component.html',
    styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent {
    authService = inject(AuthService);
    router = inject(Router);
    sidebarCollapsed = false;

    menuItems: MenuItem[] = [
        { label: 'Overview', icon: 'pi-home', route: '/admin/overview' },
        { label: 'Courses', icon: 'pi-book', route: '/admin/courses' },
        { label: 'Submissions', icon: 'pi-file', route: '/admin/submissions' },
        { label: 'Testimonials', icon: 'pi-star', route: '/admin/testimonials' },
        { label: 'Users', icon: 'pi-users', route: '/admin/users' }
    ];

    get adminUser() {
        const adminData = localStorage.getItem('adminUser');
        return adminData ? JSON.parse(adminData) : null;
    }

    get isLocalAdmin(): boolean {
        return localStorage.getItem('isAdminLoggedIn') === 'true';
    }

    toggleSidebar() {
        this.sidebarCollapsed = !this.sidebarCollapsed;
    }

    async logout() {
        // Clear localStorage admin session
        localStorage.removeItem('isAdminLoggedIn');
        localStorage.removeItem('adminUser');

        // Also sign out from Supabase if authenticated
        if (this.authService.isAuthenticated()) {
            await this.authService.signOut();
        }

        this.router.navigate(['/login']);
    }
}
