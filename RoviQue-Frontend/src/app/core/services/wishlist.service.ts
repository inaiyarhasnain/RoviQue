import { Injectable, computed, signal } from '@angular/core';
import { ProductDto } from '../models/commerce.model';

const WISHLIST_KEY = 'rovique_wishlist_items';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private readonly itemsSignal = signal<ProductDto[]>(this.loadFromStorage());

  readonly items = this.itemsSignal.asReadonly();
  readonly count = computed(() => this.itemsSignal().length);

  isWishlisted(productId: number): boolean {
    return this.itemsSignal().some((item) => item.id === productId);
  }

  toggle(product: ProductDto): boolean {
    const exists = this.isWishlisted(product.id);
    const updated = exists
      ? this.itemsSignal().filter((item) => item.id !== product.id)
      : [...this.itemsSignal(), product];

    this.itemsSignal.set(updated);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
    return !exists;
  }

  remove(productId: number): void {
    const updated = this.itemsSignal().filter((item) => item.id !== productId);
    this.itemsSignal.set(updated);
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
  }

  private loadFromStorage(): ProductDto[] {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      return raw ? (JSON.parse(raw) as ProductDto[]) : [];
    } catch {
      return [];
    }
  }
}
