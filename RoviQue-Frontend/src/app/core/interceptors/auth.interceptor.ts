import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

const PUBLIC_ENDPOINTS = [
  '/api/v1/auth/login',
  '/api/v1/auth/customer_signup',
  '/api/v1/auth/store_signup',
  '/api/v1/product/list/categories',
  '/api/v1/product/list/search',
];

function isPublicEndpoint(url: string): boolean {
  const path = url.split('?')[0].toLowerCase();
  return PUBLIC_ENDPOINTS.some((pub) => path === pub);
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const toast = inject(ToastService);

  const token = authService.token();
  const isApiCall = req.url.startsWith('/api');
  const shouldAttachToken = isApiCall && token && !isPublicEndpoint(req.url);

  const outgoingReq = shouldAttachToken
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      })
    : req;

  return next(outgoingReq).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && isApiCall && !isPublicEndpoint(req.url)) {
        if (error.status === 401 && authService.isAuthenticated()) {
          authService.logout({
            message: 'Your session is no longer valid. Please sign in again.',
            isExpired: true,
          });
        } else if (error.status === 403) {
          toast.error('Access denied. This action requires ROLE_STORE permissions.');
        }
      }
      return throwError(() => error);
    }),
  );
};
