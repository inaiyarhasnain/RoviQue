import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProductDto } from '../../core/models/commerce.model';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <section class="rq-container rq-wishlist-page">
      <div class="rq-wishlist-header">
        <div>
          <span class="rq-badge-coffee">Saved Favorites</span>
          <h1>My Wishlist ({{ wishlist.count() }})</h1>
        </div>
        <a routerLink="/" class="rq-btn rq-btn-outline">Continue Shopping</a>
      </div>

      @if (wishlist.count() === 0) {
        <div class="rq-card rq-empty-wish">
          <h2>Your wishlist is empty</h2>
          <p>Tap the heart icon on any product in the catalog to save it here.</p>
          <a routerLink="/" class="rq-btn rq-btn-primary">Explore RoviQue</a>
        </div>
      } @else {
        <div class="rq-wish-grid">
          @for (product of wishlist.items(); track product.id) {
            @let brand = product.brands?.[0];
            <article class="rq-card rq-wish-card">
              <div class="rq-wish-visual">
                @if (brand?.images?.[0]?.url) {
                  <img [src]="brand?.images?.[0]?.url" [alt]="product.name" />
                } @else {
                  <span class="rq-wish-mono">{{ product.name.slice(0, 2).toUpperCase() }}</span>
                }
                <button
                  type="button"
                  class="rq-remove-btn"
                  aria-label="Remove from wishlist"
                  (click)="wishlist.remove(product.id)"
                >
                  &times;
                </button>
              </div>
              <div class="rq-wish-body">
                <span class="rq-wish-brand">{{ brand?.name ?? 'RoviQue' }}</span>
                <h3>{{ product.name }}</h3>
                <div class="rq-wish-price">{{ (brand?.price ?? 0) | currency: 'USD' }}</div>
                <button
                  type="button"
                  class="rq-btn rq-btn-primary rq-btn-full"
                  (click)="moveToBag(product)"
                >
                  Move to Bag
                </button>
              </div>
            </article>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `
      .rq-wishlist-page {
        padding-block: 2.5rem 4rem;
      }

      .rq-wishlist-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
        margin-bottom: 1.75rem;

        h1 {
          margin-top: 0.5rem;
          font-size: 1.75rem;
        }
      }

      .rq-empty-wish {
        text-align: center;
        padding: 3rem 1.5rem;

        p {
          color: var(--rq-sand);
          margin: 0.5rem 0 1.4rem;
        }
      }

      .rq-wish-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 1.25rem;
      }

      .rq-wish-card {
        overflow: hidden;
        background: linear-gradient(180deg, rgba(170, 91, 43, 0.2) 0%, var(--rq-forest-surface) 100%);
      }

      .rq-wish-visual {
        position: relative;
        height: 170px;
        background-color: var(--rq-forest-deep);
        display: flex;
        align-items: center;
        justify-content: center;
        border-bottom: 1px solid var(--rq-coffee-border);

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .rq-wish-mono {
        font-family: var(--rq-font-display);
        font-size: 2.2rem;
        font-weight: 800;
        color: var(--rq-coffee);
      }

      .rq-remove-btn {
        position: absolute;
        top: 0.6rem;
        right: 0.6rem;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 1px solid var(--rq-coffee-border);
        background-color: rgba(7, 43, 28, 0.85);
        color: var(--rq-cream);
        font-size: 1.1rem;
        cursor: pointer;
      }

      .rq-wish-body {
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.4rem;

        h3 {
          font-size: 1rem;
        }
      }

      .rq-wish-brand {
        font-size: 0.78rem;
        font-weight: 700;
        color: #f3c4a3;
        text-transform: uppercase;
      }

      .rq-wish-price {
        font-weight: 700;
        font-size: 1.05rem;
        margin-bottom: 0.5rem;
      }

      .rq-btn-full {
        width: 100%;
      }
    `,
  ],
})
export class WishlistComponent {
  readonly wishlist = inject(WishlistService);
  private readonly auth = inject(AuthService);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  moveToBag(product: ProductDto): void {
    const brand = product.brands?.[0];
    if (!brand) return;

    if (!this.auth.isAuthenticated()) {
      this.toast.info('Please sign in to move items to your bag.');
      void this.router.navigate(['/login'], { queryParams: { returnUrl: '/wishlist' } });
      return;
    }

    this.cart
      .addToCart({
        productId: product.id,
        brandId: brand.id,
        quantity: 1,
        price: brand.price,
      })
      .subscribe({
        next: () => {
          this.wishlist.remove(product.id);
          this.toast.success(`Moved "${product.name}" to your bag.`);
        },
        error: () => this.toast.error('Could not add item to bag.'),
      });
  }
}
