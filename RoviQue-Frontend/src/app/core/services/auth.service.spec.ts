import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AuthService } from './auth.service';

function makeJwt(payload: Record<string, unknown>): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = btoa(JSON.stringify(payload));
  return `${header}.${body}.signature`;
}

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();

    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should call customer_signup for customer accounts', () => {
    let completed = false;
    service
      .signup(
        { name: 'Test User', username: 'testuser', email: 'test@rovique.com', password: 'secret' },
        'customer',
      )
      .subscribe(() => {
        completed = true;
      });

    const req = httpMock.expectOne('/api/v1/auth/customer_signup');
    expect(req.request.method).toBe('POST');
    req.flush({ message: 'Record Saved!', status: 201, data: 'Done' });
    expect(completed).toBe(true);
  });

  it('should call store_signup for store accounts', () => {
    let completed = false;
    service
      .signup(
        { name: 'Store Owner', username: 'storeowner', email: 'store@rovique.com', password: 'secret' },
        'store',
      )
      .subscribe(() => {
        completed = true;
      });

    const req = httpMock.expectOne('/api/v1/auth/store_signup');
    expect(req.request.method).toBe('POST');
    req.flush({ message: 'Record Saved!', status: 201, data: 'Done' });
    expect(completed).toBe(true);
  });

  it('should store JWT, decode role, fetch user on login, and clear on logout', () => {
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const futureExp = Math.floor(Date.now() / 1000) + 3600;
    const jwt = makeJwt({ sub: 'alex_rovi', role: 'ROLE_STORE', exp: futureExp });

    service.login({ username: 'alex_rovi', password: 'password123' }, true).subscribe();

    const loginReq = httpMock.expectOne('/api/v1/auth/login');
    expect(loginReq.request.method).toBe('POST');
    loginReq.flush({ message: 'User has LoggedIn!', status: 200, data: jwt });

    const userReq = httpMock.expectOne('/api/v1/auth/get-user?username=alex_rovi');
    expect(userReq.request.method).toBe('GET');
    userReq.flush({
      id: 1,
      name: 'Alex Rovi',
      username: 'alex_rovi',
      email: 'alex@rovique.com',
      role: 'ROLE_STORE',
    });

    expect(service.isAuthenticated()).toBe(true);
    expect(service.currentUsername()).toBe('alex_rovi');
    expect(service.isStoreRole()).toBe(true);
    expect(localStorage.getItem('rovique_jwt_token')).toBe(jwt);

    service.logout({ redirectTo: '/login' });
    expect(service.isAuthenticated()).toBe(false);
    expect(service.token()).toBeNull();
    expect(localStorage.getItem('rovique_jwt_token')).toBeNull();
    expect(navigateSpy).toHaveBeenCalledWith('/login');
  });
});
