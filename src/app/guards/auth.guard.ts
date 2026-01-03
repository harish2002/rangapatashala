import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isAuthenticated()) {
        return true;
    }

    router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
    return false;
};

export const adminGuard: CanActivateFn = () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // Check localStorage for admin session (dummy login)
    const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';

    if (isAdminLoggedIn) {
        return true;
    }

    // Also check Supabase auth for admin role
    if (authService.isAuthenticated() && authService.isAdmin()) {
        return true;
    }

    if (!authService.isAuthenticated() && !isAdminLoggedIn) {
        router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
    } else {
        router.navigate(['/']);
    }

    return false;
};

export const guestGuard: CanActivateFn = () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
        return true;
    }

    router.navigate(['/dashboard']);
    return false;
};
