import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { supabase } from '../lib/supabase';
import { User, Session, AuthError } from '@supabase/supabase-js';

export interface UserProfile {
    id: string;
    email: string;
    displayName: string;
    role: 'student' | 'parent' | 'admin';
    phone?: string;
    avatarUrl?: string;
    createdAt?: string;
}

export interface AuthState {
    user: User | null;
    profile: UserProfile | null;
    session: Session | null;
    loading: boolean;
    error: string | null;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private _user = signal<User | null>(null);
    private _profile = signal<UserProfile | null>(null);
    private _session = signal<Session | null>(null);
    private _loading = signal<boolean>(true);
    private _error = signal<string | null>(null);

    // Public computed signals
    readonly user = computed(() => this._user());
    readonly profile = computed(() => this._profile());
    readonly session = computed(() => this._session());
    readonly loading = computed(() => this._loading());
    readonly error = computed(() => this._error());

    readonly isAuthenticated = computed(() => !!this._user());
    readonly isAdmin = computed(() => this._profile()?.role === 'admin');
    readonly displayName = computed(() => this._profile()?.displayName || this._user()?.email?.split('@')[0] || 'User');

    constructor(private router: Router) {
        this.initializeAuth();
    }

    private async initializeAuth() {
        try {
            const { data: { session }, error } = await supabase.auth.getSession();

            if (error) throw error;

            if (session) {
                this._session.set(session);
                this._user.set(session.user);
                await this.loadUserProfile(session.user.id);
            }

            supabase.auth.onAuthStateChange(async (event, session) => {
                this._session.set(session);
                this._user.set(session?.user || null);

                if (session?.user) {
                    await this.loadUserProfile(session.user.id);
                } else {
                    this._profile.set(null);
                }

                if (event === 'SIGNED_OUT') {
                    this.router.navigate(['/']);
                }
            });
        } catch (error: any) {
            console.error('Auth initialization error:', error);
            this._error.set(error.message);
        } finally {
            this._loading.set(false);
        }
    }

    private async loadUserProfile(userId: string) {
        try {
            const { data, error } = await supabase
                .from('user_profiles')
                .select('*')
                .eq('id', userId)
                .single();

            if (error && error.code !== 'PGRST116') {
                throw error;
            }

            if (data) {
                this._profile.set({
                    id: data.id,
                    email: this._user()?.email || '',
                    displayName: data.display_name || '',
                    role: data.role || 'student',
                    phone: data.phone,
                    avatarUrl: data.avatar_url,
                    createdAt: data.created_at
                });
            }
        } catch (error: any) {
            console.error('Error loading user profile:', error);
        }
    }

    async signUp(email: string, password: string, displayName: string, role: 'student' | 'parent' = 'student'): Promise<{ success: boolean; error?: string }> {
        try {
            this._loading.set(true);
            this._error.set(null);

            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        display_name: displayName,
                        role: role
                    }
                }
            });

            if (error) throw error;

            if (data.user) {
                await this.createUserProfile(data.user.id, email, displayName, role);
            }

            return { success: true };
        } catch (error: any) {
            this._error.set(error.message);
            return { success: false, error: error.message };
        } finally {
            this._loading.set(false);
        }
    }

    private async createUserProfile(userId: string, email: string, displayName: string, role: string) {
        try {
            const { error } = await supabase
                .from('user_profiles')
                .insert({
                    id: userId,
                    display_name: displayName,
                    role: role
                });

            if (error) throw error;
        } catch (error: any) {
            console.error('Error creating user profile:', error);
        }
    }

    async signIn(email: string, password: string): Promise<{ success: boolean; error?: string }> {
        try {
            this._loading.set(true);
            this._error.set(null);

            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;

            return { success: true };
        } catch (error: any) {
            this._error.set(error.message);
            return { success: false, error: error.message };
        } finally {
            this._loading.set(false);
        }
    }

    async signInWithGoogle(): Promise<{ success: boolean; error?: string }> {
        try {
            this._loading.set(true);
            this._error.set(null);

            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin + '/dashboard'
                }
            });

            if (error) throw error;

            return { success: true };
        } catch (error: any) {
            this._error.set(error.message);
            return { success: false, error: error.message };
        } finally {
            this._loading.set(false);
        }
    }

    async signOut(): Promise<void> {
        try {
            this._loading.set(true);
            await supabase.auth.signOut();
            this._user.set(null);
            this._profile.set(null);
            this._session.set(null);
        } catch (error: any) {
            console.error('Sign out error:', error);
            this._error.set(error.message);
        } finally {
            this._loading.set(false);
        }
    }

    async resetPassword(email: string): Promise<{ success: boolean; error?: string }> {
        try {
            this._loading.set(true);
            this._error.set(null);

            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + '/reset-password'
            });

            if (error) throw error;

            return { success: true };
        } catch (error: any) {
            this._error.set(error.message);
            return { success: false, error: error.message };
        } finally {
            this._loading.set(false);
        }
    }

    async updateProfile(updates: Partial<UserProfile>): Promise<{ success: boolean; error?: string }> {
        try {
            const userId = this._user()?.id;
            if (!userId) throw new Error('No authenticated user');

            const { error } = await supabase
                .from('user_profiles')
                .upsert({
                    id: userId,
                    display_name: updates.displayName,
                    phone: updates.phone,
                    avatar_url: updates.avatarUrl
                });

            if (error) throw error;

            await this.loadUserProfile(userId);
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    }

    clearError() {
        this._error.set(null);
    }
}
