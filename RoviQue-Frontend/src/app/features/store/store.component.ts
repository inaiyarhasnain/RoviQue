import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CatalogService } from '../../core/services/catalog.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="rq-container rq-store-page">
      <div class="rq-store-header">
        <span class="rq-badge-coffee">ROLE_STORE Protected Portal</span>
        <h1>Store Management</h1>
        <p>Manage products and upload brand media to S3 via the Product microservice.</p>
      </div>

      <div class="rq-store-grid">
        <div class="rq-card rq-store-card">
          <h2>Register Product</h2>
          <p>Calls <code>POST /api/v1/product/add</code> (verified by API Gateway for ROLE_STORE).</p>
          <button
            type="button"
            class="rq-btn rq-btn-primary"
            [disabled]="addingProduct()"
            (click)="onAddProduct()"
          >
            {{ addingProduct() ? 'Submitting...' : 'Add Product' }}
          </button>
        </div>

        <div class="rq-card rq-store-card">
          <h2>Upload Brand Images</h2>
          <form (ngSubmit)="onUpload()" class="rq-upload-form">
            <div class="rq-field">
              <label for="brand-id" class="rq-label">Brand ID</label>
              <input
                id="brand-id"
                type="number"
                [(ngModel)]="brandId"
                name="brandId"
                min="1"
                required
                class="rq-input"
              />
            </div>

            <div class="rq-field">
              <label for="brand-files" class="rq-label">Image Files</label>
              <input
                id="brand-files"
                type="file"
                multiple
                accept="image/*"
                (change)="onFilesSelected($event)"
                class="rq-input"
              />
            </div>

            <button
              type="submit"
              class="rq-btn rq-btn-primary"
              [disabled]="uploading() || selectedFiles().length === 0"
            >
              {{ uploading() ? 'Uploading...' : 'Upload Images' }}
            </button>
          </form>

          @if (uploadedUrls().length > 0) {
            <div class="rq-uploaded-list">
              <strong>Uploaded URLs:</strong>
              <ul>
                @for (url of uploadedUrls(); track url) {
                  <li>{{ url }}</li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .rq-store-page {
        padding-block: 2.5rem 4rem;
      }

      .rq-store-header {
        margin-bottom: 1.75rem;

        h1 {
          margin-top: 0.65rem;
          font-size: 1.85rem;
        }

        p {
          margin: 0.35rem 0 0;
          color: var(--rq-muted);
        }
      }

      .rq-store-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 1.5rem;
      }

      .rq-store-card {
        padding: 1.75rem;
        border-top: 3px solid var(--rq-coffee);

        h2 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }

        p {
          color: var(--rq-sand);
          font-size: 0.9rem;
          margin-bottom: 1.25rem;
        }
      }

      .rq-upload-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .rq-uploaded-list {
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid rgba(170, 91, 43, 0.25);
        font-size: 0.85rem;
        word-break: break-all;
      }
    `,
  ],
})
export class StoreComponent {
  private readonly catalog = inject(CatalogService);
  private readonly toast = inject(ToastService);

  brandId = 1;
  readonly selectedFiles = signal<File[]>([]);
  readonly addingProduct = signal(false);
  readonly uploading = signal(false);
  readonly uploadedUrls = signal<string[]>([]);

  onAddProduct(): void {
    this.addingProduct.set(true);
    this.catalog.addProductStub().subscribe({
      next: (res) => {
        this.addingProduct.set(false);
        this.toast.success(res.data || 'Product added successfully.');
      },
      error: () => {
        this.addingProduct.set(false);
        this.toast.error('Failed to add product.');
      },
    });
  }

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFiles.set(input.files ? Array.from(input.files) : []);
  }

  onUpload(): void {
    const files = this.selectedFiles();
    if (!files.length) return;

    this.uploading.set(true);
    this.catalog.uploadBrandImages(this.brandId, files).subscribe({
      next: (urls) => {
        this.uploading.set(false);
        this.uploadedUrls.set(urls);
        this.toast.success('Images uploaded successfully.');
      },
      error: () => {
        this.uploading.set(false);
        this.toast.error('Image upload failed.');
      },
    });
  }
}
