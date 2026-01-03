import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { SelectButtonModule } from 'primeng/selectbutton';
import { DividerModule } from 'primeng/divider';
import { MessageModule } from 'primeng/message';
import { StepsModule } from 'primeng/steps';
import { AuthService } from '../../../services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterLink,
        ButtonModule,
        InputTextModule,
        PasswordModule,
        SelectButtonModule,
        DividerModule,
        MessageModule,
        StepsModule
    ],
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
    private fb = inject(FormBuilder);
    private router = inject(Router);
    authService = inject(AuthService);

    currentStep = 0;

    steps = [
        { label: 'Account Type' },
        { label: 'Details' },
        { label: 'Password' }
    ];

    roleOptions = [
        { label: 'Student', value: 'student', icon: 'pi pi-user' },
        { label: 'Parent', value: 'parent', icon: 'pi pi-users' }
    ];

    registerForm: FormGroup = this.fb.group({
        role: ['student', Validators.required],
        displayName: ['', [Validators.required, Validators.minLength(2)]],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', [Validators.pattern(/^[6-9]\d{9}$/)]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });

    errorMessage: string | null = null;
    successMessage: string | null = null;

    passwordMatchValidator(form: FormGroup) {
        const password = form.get('password');
        const confirmPassword = form.get('confirmPassword');

        if (password && confirmPassword && password.value !== confirmPassword.value) {
            confirmPassword.setErrors({ mismatch: true });
        }
        return null;
    }

    nextStep() {
        if (this.currentStep === 0) {
            // Role selection - always valid
            this.currentStep++;
        } else if (this.currentStep === 1) {
            // Validate name, email, phone
            const nameValid = this.registerForm.get('displayName')?.valid;
            const emailValid = this.registerForm.get('email')?.valid;

            if (nameValid && emailValid) {
                this.currentStep++;
            } else {
                this.registerForm.get('displayName')?.markAsTouched();
                this.registerForm.get('email')?.markAsTouched();
            }
        }
    }

    prevStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
        }
    }

    async onSubmit() {
        if (this.registerForm.invalid) {
            this.registerForm.markAllAsTouched();
            return;
        }

        this.errorMessage = null;
        this.successMessage = null;

        const { email, password, displayName, role } = this.registerForm.value;

        const result = await this.authService.signUp(email, password, displayName, role);

        if (result.success) {
            this.successMessage = 'Account created successfully! Please check your email to verify your account.';
            setTimeout(() => {
                this.router.navigate(['/login']);
            }, 3000);
        } else {
            this.errorMessage = result.error || 'Registration failed. Please try again.';
        }
    }

    async onGoogleSignup() {
        this.errorMessage = null;
        const result = await this.authService.signInWithGoogle();

        if (!result.success) {
            this.errorMessage = result.error || 'Google signup failed. Please try again.';
        }
    }

    get f() {
        return this.registerForm.controls;
    }
}
