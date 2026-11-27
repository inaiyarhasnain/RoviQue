import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../logo/logo.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LogoComponent],
  template: `
    <footer class="rq-footer">
      <div class="rq-container rq-footer-grid">
        <div class="rq-footer-col rq-footer-brand">
          <app-logo />
          <p class="rq-footer-desc">
            RoviQue brings together curated apparel, footwear, accessories, and artisan home essentials
            on a fast, JWT-secured microservice platform.
          </p>
          <div class="rq-trust-pills">
            <span>100% Authentic</span>
            <span>Stripe Secured</span>
            <span>30-Day Returns</span>
          </div>
        </div>

        <div class="rq-footer-col">
          <h3>Shop</h3>
          <ul>
            <li><a routerLink="/">All Products</a></li>
            <li><a routerLink="/" [queryParams]="{ category: 'Apparel' }">Apparel</a></li>
            <li><a routerLink="/" [queryParams]="{ category: 'Footwear' }">Footwear</a></li>
            <li><a routerLink="/" [queryParams]="{ category: 'Accessories' }">Accessories</a></li>
            <li><a routerLink="/" [queryParams]="{ category: 'Home & Roast' }">Home &amp; Roast</a></li>
          </ul>
        </div>

        <div class="rq-footer-col">
          <h3>Account</h3>
          <ul>
            <li><a routerLink="/profile">My Profile</a></li>
            <li><a routerLink="/cart">Shopping Bag</a></li>
            <li><a routerLink="/wishlist">Wishlist</a></li>
            <li><a routerLink="/login">Sign In</a></li>
            <li><a routerLink="/signup">Create Account</a></li>
          </ul>
        </div>

        <div class="rq-footer-col">
          <h3>Customer Care</h3>
          <ul>
            <li><span>Support: support&#64;rovique.com</span></li>
            <li><span>Hours: Mon – Sat, 9 AM – 8 PM</span></li>
            <li><span>Gateway: JWT + Role Security</span></li>
          </ul>
        </div>
      </div>

      <div class="rq-footer-bottom">
        <div class="rq-container rq-footer-bottom-inner">
          <span>&copy; {{ currentYear }} RoviQue. All rights reserved.</span>
          <span>Crafted with Angular 22 &amp; Spring Boot Microservices</span>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .rq-footer {
        margin-top: auto;
        background-color: var(--rq-footer-bg);
        border-top: 1px solid var(--rq-border);
        color: var(--rq-text-secondary);
      }

      .rq-footer-grid {
        display: grid;
        grid-template-columns: 1.6fr 1fr 1fr 1.1fr;
        gap: 2rem;
        padding-block: 3rem 2.25rem;
      }

      .rq-footer-desc {
        margin: 0.85rem 0 1rem;
        font-size: 0.9rem;
        color: var(--rq-text-muted);
        max-width: 340px;
      }

      .rq-trust-pills {
        display: flex;
        gap: 0.45rem;
        flex-wrap: wrap;

        span {
          font-size: 0.74rem;
          font-weight: 600;
          padding: 0.22rem 0.6rem;
          border-radius: 999px;
          background-color: var(--rq-surface);
          border: 1px solid var(--rq-border);
          color: var(--rq-text-secondary);
        }
      }

      .rq-footer-col {
        h3 {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--rq-text);
          margin-bottom: 0.85rem;
        }

        ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.88rem;
        }

        a:hover {
          color: var(--rq-orange);
        }
      }

      .rq-footer-bottom {
        border-top: 1px solid var(--rq-border);
        padding-block: 1.1rem;
        font-size: 0.84rem;
        color: var(--rq-text-muted);
      }

      .rq-footer-bottom-inner {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
      }

      @media (max-width: 900px) {
        .rq-footer-grid {
          grid-template-columns: 1fr 1fr;
        }
      }

      @media (max-width: 560px) {
        .rq-footer-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
}
