import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, of, switchMap, tap } from 'rxjs';
import { AddToCartRequest, Cart } from '../models/commerce.model';

const CART_UUID_KEY = 'rovique_cart_uuid';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);

  private readonly cartUuidSignal = signal<string | null>(localStorage.getItem(CART_UUID_KEY));
  private readonly cartSignal = signal<Cart | null>(null);

  readonly cartUuid = this.cartUuidSignal.asReadonly();
  readonly cart = this.cartSignal.asReadonly();

  readonly itemCount = computed(() =>
    (this.cartSignal()?.items ?? []).reduce((sum, item) => sum + item.quantity, 0),
  );

  readonly totalAmount = computed(() =>
    (this.cartSignal()?.items ?? []).reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  addToCart(payload: AddToCartRequest): Observable<Cart> {
    const existingUuid = this.cartUuidSignal();
    const headers = existingUuid ? new HttpHeaders({ 'X-CART-ID': existingUuid }) : undefined;

    return this.http
      .post('/api/v1/cart/add', payload, {
        headers,
        observe: 'response',
        responseType: 'text',
      })
      .pipe(
        tap((resp) => {
          const returnedUuid = resp.headers.get('X-CART-ID');
          if (returnedUuid) {
            this.setCartUuid(returnedUuid);
          }
        }),
        switchMap(() => this.loadCart()),
      );
  }

  loadCart(): Observable<Cart> {
    const uuid = this.cartUuidSignal();
    if (!uuid) {
      const empty: Cart = { id: 0, uuid: '', userId: null, items: [] };
      this.cartSignal.set(empty);
      return of(empty);
    }

    return this.http.get<Cart>(`/api/v1/cart/${encodeURIComponent(uuid)}`).pipe(
      tap((cart) => this.cartSignal.set(cart)),
    );
  }

  clearCart(): Observable<void> {
    const uuid = this.cartUuidSignal();
    if (!uuid) {
      this.resetLocalCart();
      return of(void 0);
    }

    return this.http.delete<void>(`/api/v1/cart/${encodeURIComponent(uuid)}/clear`).pipe(
      tap(() => this.resetLocalCart()),
    );
  }

  resetLocalCart(): void {
    localStorage.removeItem(CART_UUID_KEY);
    this.cartUuidSignal.set(null);
    this.cartSignal.set(null);
  }

  private setCartUuid(uuid: string): void {
    localStorage.setItem(CART_UUID_KEY, uuid);
    this.cartUuidSignal.set(uuid);
  }
}
