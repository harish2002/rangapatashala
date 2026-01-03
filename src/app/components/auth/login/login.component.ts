import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { DividerModule } from 'primeng/divider';
import { AuthService } from '../../../services/auth.service';

// Dummy admin credentials
const ADMIN_CREDENTIALS = {
    email: 'admin@rangapatashala.com',
    password: 'admin123'
};

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        ButtonModule,
        InputTextModule,
        PasswordModule,
        CheckboxModule,
        DividerModule
    ],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    // User login form
    email = '';
    password = '';
    rememberMe = false;

    // Admin login form
    adminEmail = '';
    adminPassword = '';

    loading = false;
    errorMessage = '';
    activeTabIndex = 0; // 0 = User, 1 = Admin

    constructor(
        private authService: AuthService,
        private router: Router
    ) { }

    async onSubmit() {
        if (!this.email || !this.password) {
            this.errorMessage = 'Please enter email and password';
            return;
        }

        this.loading = true;
        this.errorMessage = '';

        const result = await this.authService.signIn(this.email, this.password);

        this.loading = false;

        if (result.success) {
            this.router.navigate(['/dashboard']);
        } else {
            this.errorMessage = result.error || 'Login failed. Please try again.';
        }
    }

    onAdminLogin() {
        if (!this.adminEmail || !this.adminPassword) {
            this.errorMessage = 'Please enter admin email and password';
            return;
        }

        this.loading = true;
        this.errorMessage = '';

        // Check dummy admin credentials
        if (this.adminEmail === ADMIN_CREDENTIALS.email &&
            this.adminPassword === ADMIN_CREDENTIALS.password) {
            // Store admin session in localStorage
            localStorage.setItem('isAdminLoggedIn', 'true');
            localStorage.setItem('adminUser', JSON.stringify({
                email: ADMIN_CREDENTIALS.email,
                name: 'Administrator',
                role: 'admin'
            }));

            this.loading = false;
            this.router.navigate(['/admin']);
        } else {
            this.loading = false;
            this.errorMessage = 'Invalid admin credentials. Try: admin@rangapatashala.com / admin123';
        }
    }

    async signInWithGoogle() {
        this.loading = true;
        this.errorMessage = '';

        const result = await this.authService.signInWithGoogle();

        if (!result.success) {
            this.loading = false;
            this.errorMessage = result.error || 'Google sign-in failed. Please try again.';
        }
    }

    onTabChange(event: any) {
        this.errorMessage = '';
        this.activeTabIndex = event.index;
    }
}
