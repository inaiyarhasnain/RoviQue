import { Component, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { LogoComponent } from '../../../shared/components/logo/logo.component';

function passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value as string | undefined;
  const confirm = group.get('confirmPassword')?.value as string | undefined;
  if (!password || !confirm) return null;
  return password === confirm ? null : { mismatch: true };
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LogoComponent],
  template: `
    <section class="rq-auth-page rq-container">
      <div class="rq-auth-card rq-card">
        <div class="rq-auth-header">
          <app-logo size="lg" />
          <h1>Create Your Account</h1>
          <p>Join RoviQue as a shopper or register your storefront.</p>
        </div>

        <div class="rq-role-tabs" role="tablist" aria-label="Account type">
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="accountType() === 'customer'"
            class="rq-role-tab"
            [class.is-selected]="accountType() === 'customer'"
            (click)="accountType.set('customer')"
          >
            Customer
          </button>
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="accountType() === 'store'"
            class="rq-role-tab"
            [class.is-selected]="accountType() === 'store'"
            (click)="accountType.set('store')"
          >
            Store Seller
          </button>
        </div>

        @if (errorMessage()) {
          <div class="rq-alert-error" role="alert">
            {{ errorMessage() }}
          </div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate class="rq-auth-form">
          <div class="rq-field">
            <label for="signup-name" class="rq-label">Full Name</label>
            <input
              id="signup-name"
              type="text"
              formControlName="name"
              class="rq-input"
              [class.is-invalid]="isInvalid('name')"
              placeholder="e.g. Naiyar Hasnain"
              autocomplete="name"
            />
            @if (isInvalid('name')) {
              <span class="rq-error-text">Please enter your full name (min 2 characters).</span>
            }
          </div>

          <div class="rq-field">
            <label for="signup-username" class="rq-label">Username</label>
            <input
              id="signup-username"
              type="text"
              formControlName="username"
              class="rq-input"
              [class.is-invalid]="isInvalid('username')"
              placeholder="e.g. naiyar_h"
              autocomplete="username"
            />
            @if (isInvalid('username')) {
              <span class="rq-error-text">Username must be at least 3 characters (no spaces).</span>
            }
          </div>

          <div class="rq-field">
            <label for="signup-email" class="rq-label">Email Address</label>
            <input
              id="signup-email"
              type="email"
              formControlName="email"
              class="rq-input"
              [class.is-invalid]="isInvalid('email')"
              placeholder="you@example.com"
              autocomplete="email"
            />
            @if (isInvalid('email')) {
              <span class="rq-error-text">Please enter a valid email address.</span>
            }
          </div>

          <div class="rq-field">
            <label for="signup-password" class="rq-label">Password</label>
            <div class="rq-password-wrap">
              <input
                id="signup-password"
                [type]="showPassword() ? 'text' : 'password'"
                formControlName="password"
                class="rq-input"
                [class.is-invalid]="isInvalid('password')"
                placeholder="Min 6 characters"
                autocomplete="new-password"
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
            @if (passwordStrength(); as strength) {
              <div class="rq-strength-row">
                <div class="rq-strength-bar">
                  <div
                    class="rq-strength-fill"
                    [style.width.%]="strength.percent"
                    [style.background-color]="strength.color"
                  ></div>
                </div>
                <span class="rq-strength-label" [style.color]="strength.color">
                  {{ strength.label }}
                </span>
              </div>
            }
            @if (isInvalid('password')) {
              <span class="rq-error-text">Password must be at least 6 characters.</span>
            }
          </div>

          <div class="rq-field">
            <label for="signup-confirm" class="rq-label">Confirm Password</label>
            <input
              id="signup-confirm"
              [type]="showPassword() ? 'text' : 'password'"
              formControlName="confirmPassword"
              class="rq-input"
              [class.is-invalid]="hasMismatch() || isInvalid('confirmPassword')"
              placeholder="Re-enter password"
              autocomplete="new-password"
            />
            @if (hasMismatch()) {
              <span class="rq-error-text">Passwords do not match.</span>
            }
          </div>

          <button
            type="submit"
            class="rq-btn rq-btn-primary rq-btn-full"
            [disabled]="submitting()"
          >
            {{
              submitting()
                ? 'Creating account...'
                : accountType() === 'store'
                  ? 'Create Store Account'
                  : 'Create Customer Account'
            }}
          </button>
        </form>

        <div class="rq-auth-footer">
          Already have an account?
          <a routerLink="/login" class="rq-link-accent">Sign In</a>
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
        padding-block: 2.5rem;
        min-height: calc(100vh - 180px);
      }

      .rq-auth-card {
        width: 100%;
        max-width: 480px;
        padding: 2.25rem;
        border-top: 4px solid var(--rq-coffee);
      }

      .rq-auth-header {
        text-align: center;
        margin-bottom: 1.35rem;

        h1 {
          margin-top: 1rem;
          font-size: 1.7rem;
          color: var(--rq-cream);
        }

        p {
          margin: 0.4rem 0 0;
          color: var(--rq-muted);
          font-size: 0.9rem;
        }
      }

      .rq-role-tabs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.5rem;
        background-color: var(--rq-forest-deep);
        border: 1px solid var(--rq-coffee-border);
        border-radius: var(--rq-radius-sm);
        padding: 0.3rem;
        margin-bottom: 1.25rem;
      }

      .rq-role-tab {
        border: none;
        border-radius: 6px;
        padding: 0.55rem 0.75rem;
        background: transparent;
        color: var(--rq-sand);
        font-weight: 600;
        font-size: 0.88rem;
        cursor: pointer;
        transition: background-color 0.16s ease, color 0.16s ease;

        &.is-selected {
          background-color: var(--rq-coffee);
          color: #ffffff;
        }
      }

      .rq-alert-error {
        background-color: var(--rq-danger-bg);
        border: 1px solid var(--rq-danger);
        color: var(--rq-danger-text);
        border-radius: var(--rq-radius-sm);
        padding: 0.75rem 0.95rem;
        font-size: 0.88rem;
        font-weight: 600;
        margin-bottom: 1.1rem;
      }

      .rq-auth-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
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

        &:hover {
          color: var(--rq-orange);
        }
      }

      .rq-strength-row {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        margin-top: 0.2rem;
      }

      .rq-strength-bar {
        flex: 1;
        height: 5px;
        border-radius: 999px;
        background-color: rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }

      .rq-strength-fill {
        height: 100%;
        transition: width 0.2s ease, background-color 0.2s ease;
      }

      .rq-strength-label {
        font-size: 0.75rem;
        font-weight: 600;
      }

      .rq-btn-full {
        width: 100%;
        padding-block: 0.85rem;
        margin-top: 0.35rem;
      }

      .rq-auth-footer {
        margin-top: 1.4rem;
        padding-top: 1.15rem;
        border-top: 1px solid rgba(170, 91, 43, 0.22);
        text-align: center;
        font-size: 0.9rem;
        color: var(--rq-muted);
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
export class SignupComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly accountType = signal<'customer' | 'store'>('customer');
  readonly showPassword = signal(false);
  readonly submitting = signal(false);
  readonly errorMessage = signal<string | null>(null);
  private readonly pwValue = signal('');

  readonly form = this.fb.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      username: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/^\S+$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatchValidator },
  );

  constructor() {
    this.form.controls.password.valueChanges.subscribe((val) => this.pwValue.set(val));
  }

  readonly passwordStrength = computed(() => {
    const pw = this.pwValue();
    if (!pw) return null;
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 10) score++;
    if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;

    if (score <= 1) return { label: 'Weak', percent: 33, color: '#EF4444' };
    if (score <= 2) return { label: 'Fair', percent: 66, color: '#F59E0B' };
    return { label: 'Strong', percent: 100, color: '#2ECC71' };
  });

  isInvalid(
    controlName: 'name' | 'username' | 'email' | 'password' | 'confirmPassword',
  ): boolean {
    const ctrl = this.form.controls[controlName];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  hasMismatch(): boolean {
    const confirm = this.form.controls.confirmPassword;
    return this.form.hasError('mismatch') && (confirm.dirty || confirm.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set(null);

    const { name, username, email, password } = this.form.getRawValue();
    const trimmedUsername = username.trim();

    this.auth
      .signup(
        {
          name: name.trim(),
          username: trimmedUsername,
          email: email.trim(),
          password,
        },
        this.accountType(),
      )
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.toast.success('Account created! Please sign in with your new credentials.');
          void this.router.navigate(['/login'], {
            queryParams: { username: trimmedUsername, registered: '1' },
          });
        },
        error: (err: Error) => {
          this.submitting.set(false);
          this.errorMessage.set(err.message);
        },
      });
  }
}
