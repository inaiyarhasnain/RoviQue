import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import { BrandDto, CategoryDto, ProductDto } from '../../core/models/commerce.model';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { CatalogService } from '../../core/services/catalog.service';
import { ToastService } from '../../core/services/toast.service';
import { WishlistService } from '../../core/services/wishlist.service';

const DEMO_CATEGORIES: CategoryDto[] = [
  { id: 1, name: 'Apparel' },
  { id: 2, name: 'Footwear' },
  { id: 3, name: 'Accessories' },
  { id: 4, name: 'Home & Roast' },
];

const DEMO_PRODUCTS: ProductDto[] = [
  {
    id: 101,
    name: 'Heritage Waxed Field Jacket',
    subCategory: { id: 11, name: 'Outerwear', category: { id: 1, name: 'Apparel' } },
    brands: [
      {
        id: 201,
        name: 'RoviQue Atelier',
        price: 185,
        images: [{ id: 1, url: 'assets/products/jacket.svg' }],
        sizes: [
          { id: 1, size: 'S', quantity: '6' },
          { id: 2, size: 'M', quantity: '12' },
          { id: 3, size: 'L', quantity: '8' },
          { id: 4, size: 'XL', quantity: '4' },
        ],
      },
    ],
  },
  {
    id: 102,
    name: 'Roasted Espresso Chelsea Boots',
    subCategory: { id: 12, name: 'Boots', category: { id: 2, name: 'Footwear' } },
    brands: [
      {
        id: 202,
        name: 'Craft & Sole',
        price: 240,
        images: [{ id: 2, url: 'assets/products/boots.svg' }],
        sizes: [
          { id: 5, size: '8', quantity: '4' },
          { id: 6, size: '9', quantity: '5' },
          { id: 7, size: '10', quantity: '7' },
        ],
      },
    ],
  },
  {
    id: 103,
    name: 'Saddle-Stitched Weekender Duffel',
    subCategory: { id: 13, name: 'Travel', category: { id: 3, name: 'Accessories' } },
    brands: [
      {
        id: 203,
        name: 'Timberline',
        price: 145,
        images: [{ id: 3, url: 'assets/products/duffel.svg' }],
        sizes: [{ id: 8, size: 'One Size', quantity: '15' }],
      },
    ],
  },
  {
    id: 104,
    name: 'Copper Pour-Over Kettle',
    subCategory: { id: 14, name: 'Brewing', category: { id: 4, name: 'Home & Roast' } },
    brands: [
      {
        id: 204,
        name: 'RoastHouse',
        price: 78,
        images: [{ id: 4, url: 'assets/products/kettle.svg' }],
        sizes: [{ id: 9, size: '1.0L', quantity: '20' }],
      },
    ],
  },
  {
    id: 105,
    name: 'Minimalist Ivory Court Sneakers',
    subCategory: { id: 15, name: 'Sneakers', category: { id: 2, name: 'Footwear' } },
    brands: [
      {
        id: 205,
        name: 'Craft & Sole',
        price: 118,
        images: [{ id: 5, url: 'assets/products/sneakers.svg' }],
        sizes: [
          { id: 10, size: '8', quantity: '9' },
          { id: 11, size: '9', quantity: '11' },
          { id: 12, size: '10', quantity: '6' },
        ],
      },
    ],
  },
  {
    id: 106,
    name: 'Burnished Leather Chronograph Watch',
    subCategory: { id: 16, name: 'Watches', category: { id: 3, name: 'Accessories' } },
    brands: [
      {
        id: 206,
        name: 'RoviQue Atelier',
        price: 165,
        images: [{ id: 6, url: 'assets/products/watch.svg' }],
        sizes: [{ id: 13, size: '40mm', quantity: '10' }],
      },
    ],
  },
];

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'name-asc';
type PriceBucket = 'all' | 'under-100' | '100-200' | 'above-200';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, RouterLink],
  template: `
    <!-- Modern Editorial Landing Hero -->
    <section class="rq-hero">
      <div class="rq-container rq-hero-grid">
        <div class="rq-hero-left">
          <span class="rq-badge-coffee">NEW SEASON &middot; CURATED COLLECTION</span>
          <h1>Timeless Wardrobe &amp; Lifestyle Essentials</h1>
          <p>
            Thoughtfully crafted outerwear, leather footwear, and artisan homeware —
            backed by instant search, size selection, and JWT-secured checkout.
          </p>
          <div class="rq-hero-cta-row">
            <a href="#catalog" class="rq-btn rq-btn-primary">Explore Collection</a>
            @if (!auth.isAuthenticated()) {
              <a routerLink="/signup" class="rq-btn rq-btn-outline">Join RoviQue</a>
            } @else {
              <a routerLink="/wishlist" class="rq-btn rq-btn-outline">
                Saved Wishlist ({{ wishlist.count() }})
              </a>
            }
          </div>

          <div class="rq-hero-metrics">
            <div><strong>{{ products().length }}+</strong><span>Curated Styles</span></div>
            <div><strong>{{ categories().length }}</strong><span>Departments</span></div>
            <div><strong>4.8 ★</strong><span>Customer Rating</span></div>
          </div>
        </div>

        <div class="rq-hero-showcase">
          <div class="rq-showcase-card" (click)="selectedCategory.set('Apparel')">
            <img src="assets/products/jacket.svg" alt="Outerwear" />
            <div class="rq-showcase-cap">
              <span>Apparel</span>
              <strong>Field Jacket</strong>
            </div>
          </div>
          <div class="rq-showcase-card" (click)="selectedCategory.set('Footwear')">
            <img src="assets/products/boots.svg" alt="Footwear" />
            <div class="rq-showcase-cap">
              <span>Footwear</span>
              <strong>Chelsea Boots</strong>
            </div>
          </div>
          <div class="rq-showcase-card" (click)="selectedCategory.set('Accessories')">
            <img src="assets/products/watch.svg" alt="Accessories" />
            <div class="rq-showcase-cap">
              <span>Accessories</span>
              <strong>Chronograph</strong>
            </div>
          </div>
          <div class="rq-showcase-card" (click)="selectedCategory.set('Home & Roast')">
            <img src="assets/products/kettle.svg" alt="Home & Roast" />
            <div class="rq-showcase-cap">
              <span>Home &amp; Roast</span>
              <strong>Copper Kettle</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Shop by Category Strip -->
    <section class="rq-container rq-category-strip">
      <div class="rq-section-head">
        <h2>Shop by Category</h2>
        <button type="button" class="rq-link-btn" (click)="resetFilters()">View All</button>
      </div>
      <div class="rq-cat-cards">
        @for (cat of categories(); track cat.id) {
          <button
            type="button"
            class="rq-cat-card"
            [class.is-active]="selectedCategory() === cat.name"
            (click)="selectedCategory.set(cat.name)"
          >
            <span class="rq-cat-title">{{ cat.name }}</span>
            <span class="rq-cat-sub">Explore &rarr;</span>
          </button>
        }
      </div>
    </section>

    <!-- Catalog & Myntra-style Filters -->
    <section id="catalog" class="rq-container rq-catalog-wrap">
      @if (usingDemoCatalog()) {
        <div class="rq-demo-banner" role="status">
          <span>
            Showing curated RoviQue demo catalog (add products via Store Portal or connect live Product DB).
          </span>
          <button type="button" class="rq-btn rq-btn-outline rq-btn-xs" (click)="loadCatalog()">
            Refresh Live Catalog
          </button>
        </div>
      }

      <div class="rq-shop-layout">
        <aside class="rq-filters-panel" aria-label="Product Filters">
          <div class="rq-filters-head">
            <h2>FILTERS</h2>
            <button type="button" class="rq-clear-link" (click)="resetFilters()">CLEAR ALL</button>
          </div>

          <div class="rq-filter-group">
            <h3>Categories</h3>
            <label class="rq-radio-row">
              <input
                type="radio"
                name="category"
                [checked]="selectedCategory() === null"
                (change)="selectedCategory.set(null)"
              />
              <span>All Categories</span>
            </label>
            @for (cat of categories(); track cat.id) {
              <label class="rq-radio-row">
                <input
                  type="radio"
                  name="category"
                  [checked]="selectedCategory() === cat.name"
                  (change)="selectedCategory.set(cat.name)"
                />
                <span>{{ cat.name }}</span>
              </label>
            }
          </div>

          <div class="rq-filter-group">
            <h3>Brands</h3>
            <label class="rq-radio-row">
              <input
                type="radio"
                name="brand"
                [checked]="selectedBrand() === null"
                (change)="selectedBrand.set(null)"
              />
              <span>All Brands</span>
            </label>
            @for (b of availableBrands(); track b) {
              <label class="rq-radio-row">
                <input
                  type="radio"
                  name="brand"
                  [checked]="selectedBrand() === b"
                  (change)="selectedBrand.set(b)"
                />
                <span>{{ b }}</span>
              </label>
            }
          </div>

          <div class="rq-filter-group">
            <h3>Price Range</h3>
            <label class="rq-radio-row">
              <input type="radio" name="price" [checked]="priceBucket() === 'all'" (change)="priceBucket.set('all')" />
              <span>All Prices</span>
            </label>
            <label class="rq-radio-row">
              <input type="radio" name="price" [checked]="priceBucket() === 'under-100'" (change)="priceBucket.set('under-100')" />
              <span>Under $100</span>
            </label>
            <label class="rq-radio-row">
              <input type="radio" name="price" [checked]="priceBucket() === '100-200'" (change)="priceBucket.set('100-200')" />
              <span>$100 to $200</span>
            </label>
            <label class="rq-radio-row">
              <input type="radio" name="price" [checked]="priceBucket() === 'above-200'" (change)="priceBucket.set('above-200')" />
              <span>Above $200</span>
            </label>
          </div>
        </aside>

        <div class="rq-catalog-main">
          <div class="rq-sort-bar">
            <div class="rq-result-count">
              Showing <strong>{{ filteredProducts().length }}</strong> products
              @if (searchKeyword.trim()) {
                for "{{ searchKeyword.trim() }}"
              }
            </div>

            <div class="rq-sort-controls">
              <label for="sort-select" class="rq-sort-label">Sort by:</label>
              <select
                id="sort-select"
                [ngModel]="sortBy()"
                (ngModelChange)="sortBy.set($event)"
                class="rq-sort-select"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          @if (loading()) {
            <div class="rq-empty-state">Loading RoviQue catalog...</div>
          } @else if (filteredProducts().length === 0) {
            <div class="rq-empty-state rq-card">
              <h3>No matching styles found</h3>
              <p>Try clearing one of your active filters.</p>
              <button type="button" class="rq-btn rq-btn-primary" (click)="resetFilters()">
                Reset Filters
              </button>
            </div>
          } @else {
            <div class="rq-product-grid">
              @for (product of filteredProducts(); track product.id) {
                @let brand = getPrimaryBrand(product);
                @let mrp = getMrp(brand?.price ?? 0);
                <article class="rq-product-card rq-card">
                  <div class="rq-product-visual" (click)="openQuickView(product)">
                    @if (brand?.images?.[0]?.url) {
                      <img [src]="brand?.images?.[0]?.url" [alt]="product.name" />
                    } @else {
                      <div class="rq-product-monogram" aria-hidden="true">
                        {{ product.name.slice(0, 2).toUpperCase() }}
                      </div>
                    }

                    <span class="rq-rating-pill">4.{{ (product.id % 4) + 5 }} ★</span>

                    <button
                      type="button"
                      class="rq-wish-btn"
                      [class.is-wished]="wishlist.isWishlisted(product.id)"
                      [attr.aria-label]="wishlist.isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'"
                      (click)="onToggleWishlist(product, $event)"
                    >
                      {{ wishlist.isWishlisted(product.id) ? '♥' : '♡' }}
                    </button>

                    <div class="rq-hover-bar">
                      <span>Quick View &amp; Sizes</span>
                    </div>
                  </div>

                  <div class="rq-product-body">
                    <div class="rq-brand-row">
                      <span class="rq-brand-name">{{ brand?.name ?? 'RoviQue' }}</span>
                      <span class="rq-cat-pill">
                        {{ product.subCategory?.category?.name ?? product.subCategory?.name ?? 'Style' }}
                      </span>
                    </div>

                    <h3 class="rq-product-title" (click)="openQuickView(product)">{{ product.name }}</h3>

                    <div class="rq-price-row">
                      <span class="rq-price">{{ (brand?.price ?? 0) | currency: 'USD' }}</span>
                      @if ((brand?.price ?? 0) > 0) {
                        <span class="rq-mrp">{{ mrp | currency: 'USD' }}</span>
                        <span class="rq-discount">(20% OFF)</span>
                      }
                    </div>

                    <button
                      type="button"
                      class="rq-btn rq-btn-primary rq-btn-bag"
                      [disabled]="addingProductId() === product.id || !brand"
                      (click)="onAddToCart(product, brand)"
                    >
                      {{ addingProductId() === product.id ? 'Adding...' : 'Add to Bag' }}
                    </button>
                  </div>
                </article>
              }
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Quick View & Size Selector Modal -->
    @if (quickViewProduct(); as qv) {
      <div class="rq-modal-backdrop" (click)="closeQuickView()">
        <div class="rq-modal rq-card" role="dialog" aria-modal="true" (click)="$event.stopPropagation()">
          <button type="button" class="rq-modal-close" aria-label="Close" (click)="closeQuickView()">
            &times;
          </button>

          <div class="rq-modal-grid">
            <div class="rq-modal-visual">
              @if (selectedModalBrand()?.images?.[0]?.url) {
                <img [src]="selectedModalBrand()?.images?.[0]?.url" [alt]="qv.name" />
              } @else {
                <span>{{ qv.name.slice(0, 2).toUpperCase() }}</span>
              }
            </div>

            <div class="rq-modal-info">
              <span class="rq-badge-coffee">{{ selectedModalBrand()?.name ?? 'RoviQue' }}</span>
              <h2>{{ qv.name }}</h2>
              <div class="rq-price-row">
                <span class="rq-price">{{ (selectedModalBrand()?.price ?? 0) | currency: 'USD' }}</span>
                <span class="rq-mrp">{{ getMrp(selectedModalBrand()?.price ?? 0) | currency: 'USD' }}</span>
                <span class="rq-discount">(20% OFF)</span>
              </div>

              @if (selectedModalBrand()?.sizes?.length) {
                <div class="rq-size-picker">
                  <span class="rq-label">SELECT SIZE</span>
                  <div class="rq-size-pills">
                    @for (s of selectedModalBrand()!.sizes!; track s.id) {
                      <button
                        type="button"
                        class="rq-size-pill"
                        [class.is-selected]="selectedSize() === s.size"
                        (click)="selectedSize.set(s.size)"
                      >
                        {{ s.size }}
                      </button>
                    }
                  </div>
                </div>
              }

              <div class="rq-modal-actions">
                <button
                  type="button"
                  class="rq-btn rq-btn-primary"
                  (click)="onAddToCart(qv, selectedModalBrand()); closeQuickView()"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  class="rq-btn rq-btn-outline"
                  (click)="onToggleWishlist(qv, $event)"
                >
                  {{ wishlist.isWishlisted(qv.id) ? 'Wishlisted ♥' : 'Wishlist ♡' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .rq-hero {
        background: linear-gradient(135deg, var(--rq-surface) 0%, var(--rq-bg-alt) 100%);
        border-bottom: 1px solid var(--rq-border);
        padding-block: 3rem;
      }

      .rq-hero-grid {
        display: grid;
        grid-template-columns: 1.15fr 1fr;
        gap: 2.5rem;
        align-items: center;
      }

      .rq-hero-left {
        h1 {
          margin-top: 0.75rem;
          font-size: clamp(2rem, 3.4vw, 3rem);
          line-height: 1.1;
          color: var(--rq-text);
        }

        p {
          margin: 1rem 0 1.5rem;
          color: var(--rq-text-secondary);
          max-width: 520px;
          font-size: 1.02rem;
        }
      }

      .rq-hero-cta-row {
        display: flex;
        gap: 0.85rem;
        flex-wrap: wrap;
      }

      .rq-hero-metrics {
        display: flex;
        gap: 2rem;
        margin-top: 2rem;
        padding-top: 1.25rem;
        border-top: 1px solid var(--rq-border);

        strong {
          display: block;
          font-size: 1.25rem;
          color: var(--rq-text);
        }

        span {
          font-size: 0.8rem;
          color: var(--rq-text-muted);
        }
      }

      .rq-hero-showcase {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.9rem;
      }

      .rq-showcase-card {
        background-color: var(--rq-surface);
        border: 1px solid var(--rq-border);
        border-radius: var(--rq-radius-md);
        overflow: hidden;
        cursor: pointer;
        box-shadow: var(--rq-shadow-sm);
        transition: transform 0.16s ease, border-color 0.16s ease;

        &:hover {
          transform: translateY(-3px);
          border-color: var(--rq-coffee);
        }

        img {
          width: 100%;
          height: 120px;
          object-fit: cover;
          display: block;
        }
      }

      .rq-showcase-cap {
        padding: 0.6rem 0.75rem;
        display: flex;
        flex-direction: column;

        span {
          font-size: 0.72rem;
          color: var(--rq-coffee);
          font-weight: 700;
          text-transform: uppercase;
        }

        strong {
          font-size: 0.88rem;
          color: var(--rq-text);
        }
      }

      .rq-category-strip {
        padding-top: 2rem;
      }

      .rq-section-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;

        h2 {
          font-size: 1.35rem;
        }
      }

      .rq-link-btn {
        background: transparent;
        border: none;
        color: var(--rq-orange);
        font-weight: 700;
        cursor: pointer;
      }

      .rq-cat-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 0.9rem;
      }

      .rq-cat-card {
        background-color: var(--rq-surface);
        border: 1px solid var(--rq-border);
        border-radius: var(--rq-radius-md);
        padding: 1rem 1.15rem;
        text-align: left;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: border-color 0.15s ease, background-color 0.15s ease;

        &:hover,
        &.is-active {
          border-color: var(--rq-coffee);
          background-color: var(--rq-bg-alt);
        }
      }

      .rq-cat-title {
        font-weight: 700;
        color: var(--rq-text);
      }

      .rq-cat-sub {
        font-size: 0.8rem;
        color: var(--rq-orange);
        font-weight: 600;
      }

      .rq-catalog-wrap {
        padding-block: 2rem 4rem;
      }

      .rq-demo-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
        background-color: var(--rq-bg-alt);
        border: 1px solid var(--rq-border-strong);
        border-radius: var(--rq-radius-md);
        padding: 0.75rem 1rem;
        margin-bottom: 1.25rem;
        font-size: 0.86rem;
        color: var(--rq-text-secondary);
      }

      .rq-btn-xs {
        padding: 0.35rem 0.75rem;
        font-size: 0.8rem;
      }

      .rq-shop-layout {
        display: grid;
        grid-template-columns: 245px 1fr;
        gap: 1.5rem;
        align-items: start;
      }

      .rq-filters-panel {
        background-color: var(--rq-surface);
        border: 1px solid var(--rq-border);
        border-radius: var(--rq-radius-md);
        overflow: hidden;
        box-shadow: var(--rq-shadow-sm);
      }

      .rq-filters-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.9rem 1rem;
        background-color: var(--rq-bg-alt);
        border-bottom: 1px solid var(--rq-border);

        h2 {
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          color: var(--rq-text);
        }
      }

      .rq-clear-link {
        background: transparent;
        border: none;
        color: var(--rq-orange);
        font-size: 0.75rem;
        font-weight: 700;
        cursor: pointer;
      }

      .rq-filter-group {
        padding: 1rem;
        border-bottom: 1px solid var(--rq-border);
        display: flex;
        flex-direction: column;
        gap: 0.48rem;

        &:last-child {
          border-bottom: none;
        }

        h3 {
          font-size: 0.8rem;
          text-transform: uppercase;
          color: var(--rq-text-muted);
          margin-bottom: 0.2rem;
        }
      }

      .rq-radio-row {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        font-size: 0.88rem;
        color: var(--rq-text-secondary);
        cursor: pointer;

        input {
          accent-color: var(--rq-orange);
        }
      }

      .rq-sort-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.75rem;
        padding: 0.75rem 1rem;
        background-color: var(--rq-surface);
        border: 1px solid var(--rq-border);
        border-radius: var(--rq-radius-md);
        margin-bottom: 1.25rem;
      }

      .rq-result-count {
        font-size: 0.9rem;
        color: var(--rq-text-secondary);
      }

      .rq-sort-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .rq-sort-label {
        font-size: 0.85rem;
        color: var(--rq-text-muted);
      }

      .rq-sort-select {
        background-color: var(--rq-bg-alt);
        color: var(--rq-text);
        border: 1px solid var(--rq-border-strong);
        border-radius: 6px;
        padding: 0.4rem 0.75rem;
        font-size: 0.86rem;
      }

      .rq-product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
        gap: 1.15rem;
      }

      .rq-product-card {
        border-radius: var(--rq-radius-md);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.16s ease, box-shadow 0.16s ease;

        &:hover {
          transform: translateY(-3px);
          box-shadow: var(--rq-shadow-lg);

          .rq-hover-bar {
            opacity: 1;
          }
        }
      }

      .rq-product-visual {
        position: relative;
        height: 205px;
        background-color: var(--rq-bg-alt);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .rq-product-monogram {
        font-family: var(--rq-font-display);
        font-size: 2.5rem;
        font-weight: 800;
        color: var(--rq-coffee);
      }

      .rq-rating-pill {
        position: absolute;
        bottom: 0.65rem;
        left: 0.65rem;
        background-color: var(--rq-surface);
        border: 1px solid var(--rq-border);
        color: var(--rq-text);
        padding: 0.16rem 0.5rem;
        border-radius: 6px;
        font-size: 0.74rem;
        font-weight: 700;
      }

      .rq-wish-btn {
        position: absolute;
        top: 0.65rem;
        right: 0.65rem;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 1px solid var(--rq-border-strong);
        background-color: var(--rq-surface);
        color: var(--rq-text);
        font-size: 1.05rem;
        cursor: pointer;

        &.is-wished {
          background-color: var(--rq-orange);
          border-color: var(--rq-orange);
          color: #fff;
        }
      }

      .rq-hover-bar {
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        background-color: rgba(26, 29, 27, 0.84);
        color: #fff;
        text-align: center;
        padding: 0.35rem;
        font-size: 0.78rem;
        font-weight: 600;
        opacity: 0;
        transition: opacity 0.16s ease;
      }

      .rq-product-body {
        padding: 0.95rem;
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        flex: 1;
      }

      .rq-brand-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 0.4rem;
      }

      .rq-brand-name {
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--rq-coffee);
        text-transform: uppercase;
      }

      .rq-cat-pill {
        font-size: 0.7rem;
        background-color: var(--rq-bg-alt);
        color: var(--rq-text-secondary);
        padding: 0.12rem 0.45rem;
        border-radius: 999px;
      }

      .rq-product-title {
        font-size: 0.98rem;
        color: var(--rq-text);
        cursor: pointer;
      }

      .rq-price-row {
        display: flex;
        align-items: baseline;
        gap: 0.45rem;
        flex-wrap: wrap;
        margin-top: 0.15rem;
      }

      .rq-price {
        font-weight: 700;
        font-size: 1.05rem;
        color: var(--rq-text);
      }

      .rq-mrp {
        font-size: 0.8rem;
        color: var(--rq-text-muted);
        text-decoration: line-through;
      }

      .rq-discount {
        font-size: 0.78rem;
        font-weight: 700;
        color: var(--rq-orange);
      }

      .rq-btn-bag {
        width: 100%;
        margin-top: auto;
        padding-block: 0.55rem;
        font-size: 0.86rem;
      }

      .rq-empty-state {
        text-align: center;
        padding: 3rem 1.5rem;
      }

      .rq-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 90;
        background-color: rgba(26, 29, 27, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
      }

      .rq-modal {
        position: relative;
        width: 100%;
        max-width: 680px;
        padding: 1.75rem;
        border-top: 4px solid var(--rq-coffee);
      }

      .rq-modal-close {
        position: absolute;
        top: 0.75rem;
        right: 0.9rem;
        background: transparent;
        border: none;
        color: var(--rq-text);
        font-size: 1.6rem;
        cursor: pointer;
      }

      .rq-modal-grid {
        display: grid;
        grid-template-columns: 1fr 1.2fr;
        gap: 1.5rem;
      }

      .rq-modal-visual {
        height: 240px;
        border-radius: var(--rq-radius-md);
        background-color: var(--rq-bg-alt);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .rq-modal-info {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }

      .rq-size-pills {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        margin-top: 0.4rem;
      }

      .rq-size-pill {
        border: 1px solid var(--rq-border-strong);
        background-color: var(--rq-surface);
        color: var(--rq-text);
        border-radius: 999px;
        padding: 0.35rem 0.85rem;
        font-weight: 600;
        cursor: pointer;

        &.is-selected {
          background-color: var(--rq-coffee);
          border-color: var(--rq-coffee);
          color: #fff;
        }
      }

      .rq-modal-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: auto;
      }

      @media (max-width: 900px) {
        .rq-hero-grid,
        .rq-shop-layout,
        .rq-modal-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class HomeComponent implements OnInit {
  private readonly catalog = inject(CatalogService);
  readonly auth = inject(AuthService);
  readonly cart = inject(CartService);
  readonly wishlist = inject(WishlistService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  searchKeyword = '';
  readonly loading = signal(true);
  readonly usingDemoCatalog = signal(false);
  readonly categories = signal<CategoryDto[]>([]);
  readonly products = signal<ProductDto[]>([]);
  readonly selectedCategory = signal<string | null>(null);
  readonly selectedBrand = signal<string | null>(null);
  readonly priceBucket = signal<PriceBucket>('all');
  readonly sortBy = signal<SortOption>('recommended');
  readonly addingProductId = signal<number | null>(null);

  readonly quickViewProduct = signal<ProductDto | null>(null);
  readonly selectedSize = signal<string | null>(null);

  readonly availableBrands = computed(() => {
    const names = new Set<string>();
    for (const p of this.products()) {
      for (const b of p.brands ?? []) {
        if (b.name) names.add(b.name);
      }
    }
    return Array.from(names).sort();
  });

  readonly selectedModalBrand = computed(() => this.quickViewProduct()?.brands?.[0]);

  readonly filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    const brand = this.selectedBrand();
    const bucket = this.priceBucket();
    const sort = this.sortBy();

    const list = this.products().filter((p) => {
      const pCat = p.subCategory?.category?.name ?? p.subCategory?.name ?? '';
      if (cat && pCat.toLowerCase() !== cat.toLowerCase()) return false;

      const primaryBrand = this.getPrimaryBrand(p);
      if (brand && primaryBrand?.name !== brand) return false;

      const price = primaryBrand?.price ?? 0;
      if (bucket === 'under-100' && price >= 100) return false;
      if (bucket === '100-200' && (price < 100 || price > 200)) return false;
      if (bucket === 'above-200' && price <= 200) return false;

      return true;
    });

    if (sort === 'price-asc') {
      return [...list].sort(
        (a, b) => (this.getPrimaryBrand(a)?.price ?? 0) - (this.getPrimaryBrand(b)?.price ?? 0),
      );
    }
    if (sort === 'price-desc') {
      return [...list].sort(
        (a, b) => (this.getPrimaryBrand(b)?.price ?? 0) - (this.getPrimaryBrand(a)?.price ?? 0),
      );
    }
    if (sort === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  });

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const category = params.get('category');
      const query = params.get('q') ?? '';
      this.selectedCategory.set(category);
      if (query !== this.searchKeyword) {
        this.searchKeyword = query;
      }
      this.loadCatalog();
    });

    if (this.auth.isAuthenticated()) {
      this.cart.loadCart().subscribe({ error: () => undefined });
    }
  }

  loadCatalog(): void {
    this.loading.set(true);
    let demoFallback = false;

    forkJoin({
      categories: this.catalog.getCategories().pipe(
        catchError(() => {
          demoFallback = true;
          return of(DEMO_CATEGORIES);
        }),
      ),
      products: this.catalog.searchProducts(this.searchKeyword).pipe(
        catchError(() => {
          demoFallback = true;
          return of(this.filterDemoByKeyword());
        }),
      ),
    }).subscribe(({ categories, products }) => {
      // If live backend DB is empty, show curated demo products so the storefront looks complete
      const finalCategories = categories.length > 0 ? categories : DEMO_CATEGORIES;
      const finalProducts = products.length > 0 ? products : this.filterDemoByKeyword();
      if (products.length === 0) demoFallback = true;

      this.usingDemoCatalog.set(demoFallback);
      this.categories.set(finalCategories);
      this.products.set(finalProducts);
      this.loading.set(false);
    });
  }

  private filterDemoByKeyword(): ProductDto[] {
    const q = this.searchKeyword.trim().toLowerCase();
    return q ? DEMO_PRODUCTS.filter((p) => p.name.toLowerCase().includes(q)) : DEMO_PRODUCTS;
  }

  resetFilters(): void {
    this.searchKeyword = '';
    this.selectedCategory.set(null);
    this.selectedBrand.set(null);
    this.priceBucket.set('all');
    this.sortBy.set('recommended');
    void this.router.navigate(['/']);
  }

  getPrimaryBrand(product: ProductDto): BrandDto | undefined {
    return product.brands?.[0];
  }

  getMrp(price: number): number {
    return Math.round(price * 1.25);
  }

  openQuickView(product: ProductDto): void {
    this.quickViewProduct.set(product);
    this.selectedSize.set(product.brands?.[0]?.sizes?.[0]?.size ?? null);
  }

  closeQuickView(): void {
    this.quickViewProduct.set(null);
  }

  onToggleWishlist(product: ProductDto, event: Event): void {
    event.stopPropagation();
    const added = this.wishlist.toggle(product);
    this.toast.info(
      added ? `Saved "${product.name}" to wishlist.` : `Removed "${product.name}" from wishlist.`,
    );
  }

  onAddToCart(product: ProductDto, brand?: BrandDto): void {
    if (!this.auth.isAuthenticated()) {
      this.toast.info('Please sign in to add items to your bag.');
      void this.router.navigate(['/login'], { queryParams: { returnUrl: '/' } });
      return;
    }

    if (!brand) return;
    this.addingProductId.set(product.id);

    this.cart
      .addToCart({
        productId: product.id,
        brandId: brand.id,
        quantity: 1,
        price: brand.price,
      })
      .subscribe({
        next: () => {
          this.addingProductId.set(null);
          this.toast.success(`Added "${product.name}" to your bag.`);
        },
        error: () => {
          this.addingProductId.set(null);
          this.toast.error('Could not add item to bag. Ensure Cart & Gateway services are running.');
        },
      });
  }
}
