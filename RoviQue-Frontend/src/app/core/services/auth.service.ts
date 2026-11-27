import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, map, of, switchMap, tap, throwError } from 'rxjs';
import {
  ApiResponse,
  DecodedJwt,
  LoginRequest,
  SignupRequest,
  UserProfile,
} from '../models/auth.model';
import { ToastService } from './toast.service';

const TOKEN_STORAGE_KEY = 'rovique_jwt_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  private expiryTimerId: ReturnType<typeof setTimeout> | null = null;

  private readonly tokenSignal = signal<string | null>(null);
  private readonly userSignal = signal<UserProfile | null>(null);
  private readonly decodedSignal = signal<DecodedJwt | null>(null);

  readonly token = this.tokenSignal.asReadonly();
  readonly user = this.userSignal.asReadonly();
  readonly decodedToken = this.decodedSignal.asReadonly();

  readonly isAuthenticated = computed(() => {
    const token = this.tokenSignal();
    const decoded = this.decodedSignal();
    if (!token || !decoded) return false;
    return !this.isTokenExpired(decoded);
  });

  readonly currentUsername = computed(
    () => this.userSignal()?.username ?? this.decodedSignal()?.sub ?? null,
  );

  readonly currentRole = computed(
    () => this.userSignal()?.role ?? this.decodedSignal()?.role ?? null,
  );

  readonly isStoreRole = computed(() => this.currentRole() === 'ROLE_STORE');

  readonly tokenExpiresAt = computed(() => {
    const exp = this.decodedSignal()?.exp;
    return exp ? new Date(exp * 1000) : null;
  });

  constructor() {
    this.restoreSession();
  }

  signup(payload: SignupRequest, accountType: 'customer' | 'store'): Observable<ApiResponse<string>> {
    const endpoint =
      accountType === 'store' ? '/api/v1/auth/store_signup' : '/api/v1/auth/customer_signup';

    return this.http.post<ApiResponse<string>>(endpoint, payload).pipe(
      map((res) => {
        if (res.status >= 400 || res.data === 'Error') {
          throw new Error(res.message || 'Registration failed.');
        }
        return res;
      }),
      catchError((err: unknown) => throwError(() => new Error(this.extractErrorMessage(err)))),
    );
  }

  login(payload: LoginRequest, rememberMe = true): Observable<UserProfile | null> {
    return this.http.post<ApiResponse<string>>('/api/v1/auth/login', payload).pipe(
      map((res) => {
        if (res.status !== 200 || !res.data || res.data === 'Failed') {
          throw new Error(res.message || 'Invalid username or password.');
        }
        return res.data;
      }),
      tap((jwt) => {
        const decoded = this.decodeJwt(jwt);
        if (!decoded || this.isTokenExpired(decoded)) {
          throw new Error('Received an invalid or expired authentication token.');
        }
        this.persistToken(jwt, rememberMe);
        this.tokenSignal.set(jwt);
        this.decodedSignal.set(decoded);
        this.scheduleAutoLogout(decoded);
      }),
      switchMap(() =>
        this.fetchCurrentUser().pipe(
          catchError(() => of(null)),
        ),
      ),
      catchError((err: unknown) => throwError(() => new Error(this.extractErrorMessage(err)))),
    );
  }

  fetchCurrentUser(): Observable<UserProfile> {
    const username = this.decodedSignal()?.sub;
    if (!username) {
      return throwError(() => new Error('No authenticated username available.'));
    }

    const params = new HttpParams().set('username', username);
    return this.http.get<UserProfile & { password?: string }>('/api/v1/auth/get-user', { params }).pipe(
      map((raw) => {
        const sanitized: UserProfile = {
          id: raw.id,
          name: raw.name,
          username: raw.username,
          email: raw.email,
          role: raw.role,
        };
        this.userSignal.set(sanitized);
        return sanitized;
      }),
    );
  }

  logout(
    options: {
      redirectTo?: string;
      queryParams?: Record<string, string>;
      message?: string;
      isExpired?: boolean;
    } = {},
  ): void {
    this.clearExpiryTimer();
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);

    this.tokenSignal.set(null);
    this.decodedSignal.set(null);
    this.userSignal.set(null);

    if (options.message) {
      if (options.isExpired) {
        this.toast.error(options.message);
      } else {
        this.toast.info(options.message);
      }
    }

    const target = options.redirectTo ?? '/login';
    void this.router.navigate([target], { queryParams: options.queryParams });
  }

  private restoreSession(): void {
    const storedToken =
      localStorage.getItem(TOKEN_STORAGE_KEY) ?? sessionStorage.getItem(TOKEN_STORAGE_KEY);

    if (!storedToken) return;

    const decoded = this.decodeJwt(storedToken);
    if (!decoded || this.isTokenExpired(decoded)) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      return;
    }

    this.tokenSignal.set(storedToken);
    this.decodedSignal.set(decoded);
    this.scheduleAutoLogout(decoded);

    this.fetchCurrentUser().subscribe({
      error: () => {
        // Keep decoded JWT state if profile endpoint is temporarily unreachable
      },
    });
  }

  private persistToken(jwt: string, rememberMe: boolean): void {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);

    if (rememberMe) {
      localStorage.setItem(TOKEN_STORAGE_KEY, jwt);
    } else {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, jwt);
    }
  }

  private decodeJwt(token: string): DecodedJwt | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
      const json = decodeURIComponent(
        atob(padded)
          .split('')
          .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
          .join(''),
      );
      return JSON.parse(json) as DecodedJwt;
    } catch {
      return null;
    }
  }

  private isTokenExpired(decoded: DecodedJwt): boolean {
    if (!decoded.exp) return false;
    return Date.now() >= decoded.exp * 1000;
  }

  private scheduleAutoLogout(decoded: DecodedJwt): void {
    this.clearExpiryTimer();
    if (!decoded.exp) return;

    const msRemaining = decoded.exp * 1000 - Date.now();
    if (msRemaining <= 0) {
      this.logout({
        message: 'Your session has expired. Please sign in again.',
        isExpired: true,
      });
      return;
    }

    // Cap setTimeout to 24h max safe 32-bit int
    const safeDelay = Math.min(msRemaining, 2_147_483_647);
    this.expiryTimerId = setTimeout(() => {
      this.logout({
        message: 'Your session expired. Please sign in again.',
        isExpired: true,
      });
    }, safeDelay);
  }

  private clearExpiryTimer(): void {
    if (this.expiryTimerId !== null) {
      clearTimeout(this.expiryTimerId);
      this.expiryTimerId = null;
    }
  }

  private extractErrorMessage(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      const body = err.error as Partial<ApiResponse<unknown>> | string | null;
      if (body && typeof body === 'object' && 'message' in body && body.message) {
        return body.message;
      }
      if (typeof body === 'string' && body.trim()) {
        return body;
      }
      if (err.status === 0 || err.status === 502 || err.status === 504) {
        return 'Cannot reach RoviQue API Gateway (localhost:8080). Please start Eureka Server, Auth Service, and API Gateway.';
      }
      if (err.status === 401 || err.status === 403) {
        return 'Username or password did not match. Please try again.';
      }
      return `Request failed (${err.status}).`;
    }
    if (err instanceof Error) return err.message;
    return 'An unexpected authentication error occurred.';
  }
}
