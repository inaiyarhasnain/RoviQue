import { DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [DatePipe],
  template: `
    <section class="rq-container rq-profile-page">
      <div class="rq-card rq-profile-card">
        <div class="rq-profile-top">
          <div>
            <span class="rq-badge-coffee">{{ auth.currentRole() ?? 'AUTHENTICATED' }}</span>
            <h1>{{ auth.user()?.name ?? auth.currentUsername() }}</h1>
            <p class="rq-username">&#64;{{ auth.currentUsername() }}</p>
          </div>

          <button type="button" class="rq-btn rq-btn-primary" (click)="onLogout()">
            Sign Out
          </button>
        </div>

        <div class="rq-info-grid">
          <div class="rq-info-item">
            <span class="rq-info-label">Email</span>
            <strong>{{ auth.user()?.email ?? 'Loaded from Auth Service' }}</strong>
          </div>
          <div class="rq-info-item">
            <span class="rq-info-label">User ID</span>
            <strong>{{ auth.user()?.id ?? '—' }}</strong>
          </div>
          <div class="rq-info-item">
            <span class="rq-info-label">Role</span>
            <strong>{{ auth.currentRole() }}</strong>
          </div>
          <div class="rq-info-item">
            <span class="rq-info-label">JWT Expires</span>
            <strong>
              @if (auth.tokenExpiresAt(); as exp) {
                {{ exp | date: 'medium' }}
              } @else {
                Active Session
              }
            </strong>
          </div>
        </div>

        <div class="rq-profile-actions">
          <button
            type="button"
            class="rq-btn rq-btn-outline"
            [disabled]="refreshing()"
            (click)="refreshProfile()"
          >
            {{ refreshing() ? 'Refreshing...' : 'Refresh Account Details' }}
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .rq-profile-page {
        padding-block: 3rem;
        display: flex;
        justify-content: center;
      }

      .rq-profile-card {
        width: 100%;
        max-width: 680px;
        padding: 2rem;
        border-top: 4px solid var(--rq-coffee);
      }

      .rq-profile-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 1rem;
        flex-wrap: wrap;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid rgba(170, 91, 43, 0.25);

        h1 {
          margin-top: 0.65rem;
          font-size: 1.75rem;
        }
      }

      .rq-username {
        margin: 0.2rem 0 0;
        color: var(--rq-muted);
      }

      .rq-info-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1rem;
        margin-block: 1.5rem;
      }

      .rq-info-item {
        background-color: var(--rq-forest-deep);
        border: 1px solid rgba(170, 91, 43, 0.25);
        border-radius: var(--rq-radius-md);
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
      }

      .rq-info-label {
        font-size: 0.78rem;
        color: var(--rq-coffee);
        text-transform: uppercase;
        font-weight: 700;
        letter-spacing: 0.04em;
      }

      .rq-profile-actions {
        display: flex;
        justify-content: flex-end;
      }
    `,
  ],
})
export class ProfileComponent implements OnInit {
  readonly auth = inject(AuthService);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);

  readonly refreshing = signal(false);

  ngOnInit(): void {
    if (!this.auth.user()) {
      this.refreshProfile(true);
    }
  }

  refreshProfile(silent = false): void {
    this.refreshing.set(true);
    this.auth.fetchCurrentUser().subscribe({
      next: () => {
        this.refreshing.set(false);
        if (!silent) this.toast.success('Account details refreshed.');
      },
      error: () => {
        this.refreshing.set(false);
        if (!silent) this.toast.error('Could not reach Auth Service.');
      },
    });
  }

  onLogout(): void {
    this.cart.resetLocalCart();
    this.auth.logout({
      redirectTo: '/login',
      queryParams: { loggedOut: '1' },
      message: 'You have been logged out successfully.',
    });
  }
}
