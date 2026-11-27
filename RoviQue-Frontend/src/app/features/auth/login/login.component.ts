import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { ToastService } from '../../../core/services/toast.service';
import { LogoComponent } from '../../../shared/components/logo/logo.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LogoComponent],
  template: `
    <section class="rq-auth-page rq-container">
      <div class="rq-auth-card rq-card">
        <div class="rq-auth-header">
          <app-logo size="lg" />
          <h1>Welcome Back</h1>
          <p>Sign in with your RoviQue credentials to continue shopping or manage your store.</p>
        </div>

        @if (statusNotice()) {
          <div class="rq-alert-success" role="status">
            {{ statusNotice() }}
          </div>
        }

        @if (errorMessage()) {
          <div class="rq-alert-error" role="alert">
            {{ errorMessage() }}
          </div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="rq-auth-form">
          <div class="rq-field">
            <label for="login-username" class="rq-label">Username</label>
            <input
              id="login-username"
              type="text"
              formControlName="username"
              class="rq-input"
              [class.is-invalid]="isInvalid('username')"
              placeholder="e.g. alex_rovi"
              autocomplete="username"
            />
            @if (isInvalid('username')) {
              <span class="rq-error-text">Username is required (min 3 characters).</span>
            }
          </div>

          <div class="rq-field">
            <label for="login-password" class="rq-label">Password</label>
            <div class="rq-password-wrap">
              <input
                id="login-password"
                [type]="showPassword() ? 'text' : 'password'"
                formControlName="password"
                class="rq-input"
                [class.is-invalid]="isInvalid('password')"
                placeholder="Enter your password"
                autocomplete="current-password"
              />
              <button
                type="button"
                class="rq-toggle-pw"
                (click)="showPassword.set(!showPassword())"
                [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
              >
                {{ showPassword() ? 'Hide' : 'Show' }}
              </button>
            </div>
            @if (isInvalid('password')) {
              <span class="rq-error-text">Password is required (min 4 characters).</span>
            }
          </div>

          <div class="rq-auth-options">
            <label class="rq-checkbox-label">
              <input type="checkbox" formControlName="rememberMe" />
              <span>Keep me signed in</span>
            </label>
            <span class="rq-jwt-note">JWT Secured</span>
          </div>

          <button
            type="submit"
            class="rq-btn rq-btn-primary rq-btn-full"
            [disabled]="submitting()"
          >
            {{ submitting() ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <div class="rq-auth-footer">
          New to RoviQue?
          <a routerLink="/signup" class="rq-link-accent">Create an account</a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .rq-auth-page {
        display: flex;
        align-items: center;
        justify-content: center;
        padding-block: 3rem;
        min-height: calc(100vh - 210px);
      }

      .rq-auth-card {
        width: 100%;
        max-width: 450px;
        padding: 2.25rem;
        border-top: 4px solid var(--rq-coffee);
      }

      .rq-auth-header {
        text-align: center;
        margin-bottom: 1.5rem;

        h1 {
          margin-top: 1rem;
          font-size: 1.75rem;
          color: var(--rq-text);
        }

        p {
          margin: 0.45rem 0 0;
          color: var(--rq-text-muted);
          font-size: 0.92rem;
        }
      }

      .rq-alert-success {
        background-color: var(--rq-success-bg);
        border: 1px solid var(--rq-success);
        color: var(--rq-success);
        border-radius: var(--rq-radius-sm);
        padding: 0.75rem 0.95rem;
        font-size: 0.88rem;
        font-weight: 600;
        margin-bottom: 1.15rem;
      }

      .rq-alert-error {
        background-color: var(--rq-danger-bg);
        border: 1px solid var(--rq-danger);
        color: var(--rq-danger-text);
        border-radius: var(--rq-radius-sm);
        padding: 0.75rem 0.95rem;
        font-size: 0.88rem;
        font-weight: 600;
        margin-bottom: 1.15rem;
      }

      .rq-auth-form {
        display: flex;
        flex-direction: column;
        gap: 1.1rem;
      }

      .rq-password-wrap {
        position: relative;
        display: flex;
        align-items: center;

        .rq-input {
          padding-right: 4.2rem;
        }
      }

      .rq-toggle-pw {
        position: absolute;
        right: 0.65rem;
        background: transparent;
        border: none;
        color: var(--rq-coffee);
        font-weight: 600;
        font-size: 0.82rem;
        cursor: pointer;
        padding: 0.25rem 0.4rem;
      }

      .rq-auth-options {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 0.85rem;
      }

      .rq-checkbox-label {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        color: var(--rq-text-secondary);
        cursor: pointer;

        input {
          accent-color: var(--rq-orange);
          width: 16px;
          height: 16px;
        }
      }

      .rq-jwt-note {
        color: var(--rq-coffee);
        font-weight: 700;
        font-size: 0.76rem;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      .rq-btn-full {
        width: 100%;
        padding-block: 0.85rem;
        margin-top: 0.35rem;
      }

      .rq-auth-footer {
        margin-top: 1.5rem;
        padding-top: 1.25rem;
        border-top: 1px solid var(--rq-border);
        text-align: center;
        font-size: 0.9rem;
        color: var(--rq-text-muted);
      }

      .rq-link-accent {
        color: var(--rq-orange);
        font-weight: 600;
        margin-left: 0.25rem;

        &:hover {
          text-decoration: underline;
        }
      }
    `,
  ],
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly showPassword = signal(false);
  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly statusNotice = signal<string | null>(
    this.route.snapshot.queryParamMap.get('loggedOut') === '1'
      ? 'You have been logged out successfully.'
      : this.route.snapshot.queryParamMap.get('registered') === '1'
        ? 'Account created successfully! Please sign in below.'
        : null,
  );

  readonly form = this.fb.nonNullable.group({
    username: [
      this.route.snapshot.queryParamMap.get('username') ?? '',
      [Validators.required, Validators.minLength(3)],
    ],
    password: ['', [Validators.required, Validators.minLength(4)]],
    rememberMe: [true],
  });

  isInvalid(controlName: 'username' | 'password'): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);
    this.statusNotice.set(null);

    const { username, password, rememberMe } = this.form.getRawValue();
    this.auth.login({ username: username.trim(), password }, rememberMe).subscribe({
      next: () => {
        this.submitting.set(false);
        this.toast.success(`Welcome back, ${username.trim()}! You are now signed in.`);
        this.cart.loadCart().subscribe({ error: () => undefined });
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';
        void this.router.navigateByUrl(returnUrl);
      },
      error: (err: Error) => {
        this.submitting.set(false);
        this.errorMessage.set(err.message);
        this.toast.error(err.message);
      },
    });
  }
}
