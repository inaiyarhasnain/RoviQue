import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { AppTheme, ThemeService } from '../../../core/services/theme.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule, LogoComponent],
  template: `
    <div class="rq-top-strip">
      <div class="rq-container rq-top-strip-inner">
        <span>Free Express Delivery on orders above $99 &middot; 30-Day Easy Returns</span>
        <div class="rq-theme-bar" role="group" aria-label="Color theme">
          <span class="rq-theme-label">Theme:</span>
          <button
            type="button"
            class="rq-theme-dot"
            [class.is-active]="themeService.theme() === 'cream'"
            (click)="setTheme('cream')"
          >
            Cream
          </button>
          <button
            type="button"
            class="rq-theme-dot"
            [class.is-active]="themeService.theme() === 'slate'"
            (click)="setTheme('slate')"
          >
            Grey
          </button>
          <button
            type="button"
            class="rq-theme-dot"
            [class.is-active]="themeService.theme() === 'forest'"
            (click)="setTheme('forest')"
          >
            Forest
          </button>
        </div>
      </div>
    </div>

    <header class="rq-navbar">
      <div class="rq-container rq-navbar-inner">
        <div class="rq-left-cluster">
          <button
            type="button"
            class="rq-hamburger"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="Toggle navigation menu"
            (click)="mobileOpen.set(!mobileOpen())"
          >
            <span></span><span></span><span></span>
          </button>

          <a routerLink="/" class="rq-brand-link" aria-label="RoviQue Home">
            <app-logo />
          </a>
        </div>

        <nav class="rq-nav-links" aria-label="Category Navigation">
          <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }">
            All
          </a>
          <a routerLink="/" [queryParams]="{ category: 'Apparel' }">Apparel</a>
          <a routerLink="/" [queryParams]="{ category: 'Footwear' }">Footwear</a>
          <a routerLink="/" [queryParams]="{ category: 'Accessories' }">Accessories</a>
          <a routerLink="/" [queryParams]="{ category: 'Home & Roast' }">Home &amp; Roast</a>
          @if (auth.isStoreRole()) {
            <a routerLink="/store" routerLinkActive="is-active">Store</a>
          }
        </nav>

        <form (ngSubmit)="onQuickSearch()" class="rq-nav-search">
          <input
            type="search"
            [(ngModel)]="navSearchQuery"
            name="navSearch"
            class="rq-nav-search-input"
            placeholder="Search products, brands & styles..."
            aria-label="Search catalog"
          />
          <button type="submit" class="rq-nav-search-btn" aria-label="Search">Search</button>
        </form>

        <div class="rq-auth-controls">
          <a routerLink="/wishlist" routerLinkActive="is-active" class="rq-icon-action">
            <span>Wishlist</span>
            @if (wishlist.count() > 0) {
              <span class="rq-count-pill rq-pill-coffee">{{ wishlist.count() }}</span>
            }
          </a>

          <a routerLink="/cart" routerLinkActive="is-active" class="rq-icon-action">
            <span>Bag</span>
            @if (cart.itemCount() > 0) {
              <span class="rq-count-pill rq-pill-orange">{{ cart.itemCount() }}</span>
            }
          </a>

          @if (auth.isAuthenticated()) {
            <a routerLink="/profile" routerLinkActive="is-active" class="rq-user-chip">
              <span class="rq-user-name">&#64;{{ auth.currentUsername() }}</span>
            </a>
            <button type="button" class="rq-btn rq-btn-outline rq-btn-sm" (click)="onLogout()">
              Logout
            </button>
          } @else {
            <a routerLink="/login" class="rq-btn rq-btn-outline rq-btn-sm">Sign In</a>
            <a routerLink="/signup" class="rq-btn rq-btn-primary rq-btn-sm">Sign Up</a>
          }
        </div>
      </div>

      @if (mobileOpen()) {
        <div class="rq-mobile-drawer">
          <form (ngSubmit)="onQuickSearch(); mobileOpen.set(false)" class="rq-mobile-search">
            <input
              type="search"
              [(ngModel)]="navSearchQuery"
              name="mobileSearch"
              class="rq-input"
              placeholder="Search products..."
            />
            <button type="submit" class="rq-btn rq-btn-primary rq-btn-sm">Go</button>
          </form>
          <div class="rq-mobile-links">
            <a routerLink="/" (click)="mobileOpen.set(false)">All Products</a>
            <a routerLink="/" [queryParams]="{ category: 'Apparel' }" (click)="mobileOpen.set(false)">Apparel</a>
            <a routerLink="/" [queryParams]="{ category: 'Footwear' }" (click)="mobileOpen.set(false)">Footwear</a>
            <a routerLink="/" [queryParams]="{ category: 'Accessories' }" (click)="mobileOpen.set(false)">Accessories</a>
            <a routerLink="/" [queryParams]="{ category: 'Home & Roast' }" (click)="mobileOpen.set(false)">Home &amp; Roast</a>
            <a routerLink="/wishlist" (click)="mobileOpen.set(false)">Wishlist ({{ wishlist.count() }})</a>
            <a routerLink="/cart" (click)="mobileOpen.set(false)">Bag ({{ cart.itemCount() }})</a>
            @if (auth.isAuthenticated()) {
              <a routerLink="/profile" (click)="mobileOpen.set(false)">My Account (&#64;{{ auth.currentUsername() }})</a>
              @if (auth.isStoreRole()) {
                <a routerLink="/store" (click)="mobileOpen.set(false)">Store Portal</a>
              }
            }
          </div>
        </div>
      }
    </header>
  `,
  styles: [
    `
      .rq-top-strip {
        background-color: var(--rq-bg-alt);
        border-bottom: 1px solid var(--rq-border);
        font-size: 0.78rem;
        color: var(--rq-text-secondary);
        padding-block: 0.38rem;
      }

      .rq-top-strip-inner {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .rq-theme-bar {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
      }

      .rq-theme-label {
        font-weight: 600;
        color: var(--rq-text-muted);
      }

      .rq-theme-dot {
        border: 1px solid var(--rq-border-strong);
        background-color: var(--rq-surface);
        color: var(--rq-text-secondary);
        border-radius: 999px;
        padding: 0.14rem 0.6rem;
        font-size: 0.74rem;
        font-weight: 600;
        cursor: pointer;

        &.is-active {
          background-color: var(--rq-coffee);
          border-color: var(--rq-coffee);
          color: #fff;
        }
      }

      .rq-navbar {
        position: sticky;
        top: 0;
        z-index: 50;
        background-color: var(--rq-header-bg);
        border-bottom: 1px solid var(--rq-border);
        box-shadow: var(--rq-shadow-sm);
      }

      .rq-navbar-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        min-height: 70px;
      }

      .rq-left-cluster {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .rq-hamburger {
        display: none;
        flex-direction: column;
        gap: 4px;
        background: transparent;
        border: 1px solid var(--rq-border-strong);
        border-radius: 6px;
        padding: 0.45rem;
        cursor: pointer;

        span {
          display: block;
          width: 18px;
          height: 2px;
          background-color: var(--rq-text);
        }
      }

      .rq-nav-links {
        display: flex;
        align-items: center;
        gap: 1.15rem;

        a {
          font-size: 0.86rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          color: var(--rq-text-secondary);
          padding: 0.45rem 0.15rem;
          border-bottom: 2px solid transparent;
          white-space: nowrap;

          &:hover,
          &.is-active {
            color: var(--rq-text);
            border-bottom-color: var(--rq-orange);
          }
        }
      }

      .rq-nav-search {
        flex: 1;
        max-width: 310px;
        display: flex;
        align-items: center;
        background-color: var(--rq-bg-alt);
        border: 1px solid var(--rq-border);
        border-radius: var(--rq-radius-sm);
        overflow: hidden;

        &:focus-within {
          border-color: var(--rq-orange);
          background-color: var(--rq-surface);
        }
      }

      .rq-nav-search-input {
        flex: 1;
        background: transparent;
        border: none;
        color: var(--rq-text);
        padding: 0.5rem 0.75rem;
        font-size: 0.86rem;

        &:focus {
          outline: none;
        }
      }

      .rq-nav-search-btn {
        background-color: var(--rq-coffee);
        color: #fff;
        border: none;
        padding: 0.52rem 0.85rem;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;

        &:hover {
          background-color: var(--rq-orange);
        }
      }

      .rq-auth-controls {
        display: flex;
        align-items: center;
        gap: 0.65rem;
      }

      .rq-icon-action {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        font-size: 0.86rem;
        font-weight: 600;
        color: var(--rq-text-secondary);
        padding: 0.35rem 0.5rem;
        border-radius: 6px;

        &:hover,
        &.is-active {
          color: var(--rq-text);
          background-color: var(--rq-bg-alt);
        }
      }

      .rq-count-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 19px;
        height: 19px;
        padding: 0 5px;
        border-radius: 999px;
        color: #fff;
        font-size: 0.72rem;
        font-weight: 700;
      }

      .rq-pill-orange {
        background-color: var(--rq-orange);
      }

      .rq-pill-coffee {
        background-color: var(--rq-coffee);
      }

      .rq-user-chip {
        display: inline-flex;
        align-items: center;
        background-color: var(--rq-bg-alt);
        border: 1px solid var(--rq-border-strong);
        border-radius: var(--rq-radius-pill);
        padding: 0.3rem 0.75rem;
        font-size: 0.82rem;
        font-weight: 600;
      }

      .rq-btn-sm {
        padding: 0.42rem 0.85rem;
        font-size: 0.84rem;
      }

      .rq-mobile-drawer {
        background-color: var(--rq-surface);
        border-top: 1px solid var(--rq-border);
        padding: 1rem 1.25rem;
      }

      .rq-mobile-search {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 0.85rem;
      }

      .rq-mobile-links {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.65rem;

        a {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--rq-text-secondary);
          padding: 0.35rem 0;
        }
      }

      @media (max-width: 1080px) {
        .rq-nav-links,
        .rq-nav-search {
          display: none;
        }
        .rq-hamburger {
          display: flex;
        }
      }

      @media (max-width: 640px) {
        .rq-icon-action,
        .rq-user-chip {
          display: none;
        }
      }
    `,
  ],
})
export class NavbarComponent {
  readonly auth = inject(AuthService);
  readonly cart = inject(CartService);
  readonly wishlist = inject(WishlistService);
  readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  navSearchQuery = '';
  readonly mobileOpen = signal(false);

  setTheme(theme: AppTheme): void {
    this.themeService.setTheme(theme);
  }

  onQuickSearch(): void {
    void this.router.navigate(['/'], {
      queryParams: { q: this.navSearchQuery.trim() || null },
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
