import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlaceOrderResponse } from '../../core/models/commerce.model';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <section class="rq-container rq-cart-page">
      <div class="rq-page-header">
        <div>
          <h1>Your Shopping Cart</h1>
          @if (cartService.cartUuid()) {
            <p class="rq-cart-id">Cart ID: <code>{{ cartService.cartUuid() }}</code></p>
          }
        </div>
        @if ((cartService.cart()?.items?.length ?? 0) > 0) {
          <button
            type="button"
            class="rq-btn rq-btn-outline"
            [disabled]="clearing()"
            (click)="onClearCart()"
          >
            {{ clearing() ? 'Clearing...' : 'Clear Cart' }}
          </button>
        }
      </div>

      @if (placedOrder(); as order) {
        <div class="rq-card rq-order-card">
          <span class="rq-badge-coffee">Order Created</span>
          <h2>Order #{{ order.orderId }}</h2>
          <p>{{ order.message }}</p>
          <p class="rq-order-total">Total: <strong>{{ order.totalAmount | currency: 'USD' }}</strong></p>

          <div class="rq-order-actions">
            <button
              type="button"
              class="rq-btn rq-btn-primary"
              [disabled]="initiatingPayment()"
              (click)="onPayWithStripe(order.orderId)"
            >
              {{ initiatingPayment() ? 'Creating Stripe Session...' : 'Pay Now with Stripe' }}
            </button>
            <a routerLink="/" class="rq-btn rq-btn-outline">Continue Shopping</a>
          </div>
        </div>
      } @else if (loading()) {
        <div class="rq-card rq-empty-cart">Loading your cart...</div>
      } @else if ((cartService.cart()?.items?.length ?? 0) === 0) {
        <div class="rq-card rq-empty-cart">
          <h2>Your cart is empty</h2>
          <p>Browse the RoviQue catalog and add items to get started.</p>
          <a routerLink="/" class="rq-btn rq-btn-primary">Browse Catalog</a>
        </div>
      } @else {
        <div class="rq-cart-layout">
          <div class="rq-cart-items rq-card">
            @for (item of cartService.cart()!.items; track item.id) {
              <div class="rq-cart-row">
                <div>
                  <h3>Product #{{ item.productId }}</h3>
                  <span class="rq-item-meta">Brand ID: {{ item.brandId }} &middot; Qty: {{ item.quantity }}</span>
                </div>
                <div class="rq-item-price">
                  {{ item.price * item.quantity | currency: 'USD' }}
                </div>
              </div>
            }
          </div>

          <aside class="rq-summary rq-card">
            <h2>Order Summary</h2>
            <div class="rq-summary-line">
              <span>Items ({{ cartService.itemCount() }})</span>
              <span>{{ cartService.totalAmount() | currency: 'USD' }}</span>
            </div>
            <div class="rq-summary-line rq-summary-total">
              <span>Total</span>
              <span>{{ cartService.totalAmount() | currency: 'USD' }}</span>
            </div>

            <button
              type="button"
              class="rq-btn rq-btn-primary rq-btn-full"
              [disabled]="placingOrder()"
              (click)="onPlaceOrder()"
            >
              {{ placingOrder() ? 'Placing Order...' : 'Place Order' }}
            </button>
          </aside>
        </div>
      }
    </section>
  `,
  styles: [
    `
      .rq-cart-page {
        padding-block: 2.5rem 4rem;
      }

      .rq-page-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
        margin-bottom: 1.75rem;
      }

      .rq-cart-id {
        margin: 0.35rem 0 0;
        color: var(--rq-muted);
        font-size: 0.85rem;
      }

      .rq-cart-layout {
        display: grid;
        grid-template-columns: 1.6fr 1fr;
        gap: 1.5rem;
        align-items: start;
      }

      .rq-cart-items {
        padding: 1.25rem;
      }

      .rq-cart-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-block: 0.95rem;
        border-bottom: 1px solid rgba(170, 91, 43, 0.22);

        &:last-child {
          border-bottom: none;
        }

        h3 {
          font-size: 1.02rem;
          color: var(--rq-cream);
        }
      }

      .rq-item-meta {
        font-size: 0.84rem;
        color: var(--rq-muted);
      }

      .rq-item-price {
        font-weight: 700;
        font-size: 1.05rem;
        color: var(--rq-cream);
      }

      .rq-summary {
        padding: 1.5rem;
        border-top: 3px solid var(--rq-coffee);

        h2 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
        }
      }

      .rq-summary-line {
        display: flex;
        justify-content: space-between;
        padding-block: 0.55rem;
        color: var(--rq-sand);
      }

      .rq-summary-total {
        margin-top: 0.5rem;
        padding-top: 0.85rem;
        border-top: 1px solid var(--rq-coffee-border);
        color: var(--rq-cream);
        font-weight: 700;
        font-size: 1.15rem;
      }

      .rq-btn-full {
        width: 100%;
        margin-top: 1.25rem;
      }

      .rq-empty-cart,
      .rq-order-card {
        padding: 2.5rem;
        text-align: center;

        h2 {
          margin: 0.75rem 0 0.5rem;
        }

        p {
          color: var(--rq-sand);
          margin-bottom: 1.25rem;
        }
      }

      .rq-order-actions {
        display: flex;
        justify-content: center;
        gap: 0.85rem;
        flex-wrap: wrap;
      }

      @media (max-width: 820px) {
        .rq-cart-layout {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class CartComponent implements OnInit {
  readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);
  private readonly toast = inject(ToastService);

  readonly loading = signal(true);
  readonly clearing = signal(false);
  readonly placingOrder = signal(false);
  readonly initiatingPayment = signal(false);
  readonly placedOrder = signal<PlaceOrderResponse | null>(null);

  ngOnInit(): void {
    this.cartService.loadCart().subscribe({
      next: () => this.loading.set(false),
      error: () => this.loading.set(false),
    });
  }

  onClearCart(): void {
    this.clearing.set(true);
    this.cartService.clearCart().subscribe({
      next: () => {
        this.clearing.set(false);
        this.toast.info('Cart cleared.');
      },
      error: () => {
        this.clearing.set(false);
        this.toast.error('Failed to clear cart.');
      },
    });
  }

  onPlaceOrder(): void {
    const uuid = this.cartService.cartUuid();
    if (!uuid) return;

    this.placingOrder.set(true);
    this.orderService.placeOrder(uuid).subscribe({
      next: (order) => {
        this.placingOrder.set(false);
        this.placedOrder.set(order);
        this.cartService.resetLocalCart();
        this.toast.success(`Order #${order.orderId} placed!`);
      },
      error: () => {
        this.placingOrder.set(false);
        this.toast.error('Could not place order. Ensure Order Service is running.');
      },
    });
  }

  onPayWithStripe(orderId: number): void {
    this.initiatingPayment.set(true);
    this.orderService.createStripeCheckout(orderId).subscribe({
      next: (session) => {
        this.initiatingPayment.set(false);
        if (session.checkoutUrl) {
          window.location.href = session.checkoutUrl;
        } else {
          this.toast.error('No Stripe checkout URL returned.');
        }
      },
      error: () => {
        this.initiatingPayment.set(false);
        this.toast.error('Could not start Stripe checkout.');
      },
    });
  }
}
