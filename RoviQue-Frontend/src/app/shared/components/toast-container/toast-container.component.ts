import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  template: `
    <div class="rq-toast-stack" aria-live="polite" aria-atomic="true">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="rq-toast"
          [class.is-success]="toast.type === 'success'"
          [class.is-error]="toast.type === 'error'"
          [class.is-info]="toast.type === 'info'"
          role="status"
        >
          <span>{{ toast.text }}</span>
          <button
            type="button"
            class="rq-toast-close"
            aria-label="Dismiss notification"
            (click)="toastService.dismiss(toast.id)"
          >
            &times;
          </button>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .rq-toast-stack {
        position: fixed;
        bottom: 1.25rem;
        right: 1.25rem;
        z-index: 100;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
        max-width: 380px;
      }

      .rq-toast {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.9rem 1.05rem;
        border-radius: var(--rq-radius-md);
        background-color: var(--rq-surface);
        color: var(--rq-text);
        border: 1px solid var(--rq-border);
        box-shadow: var(--rq-shadow-lg);
        font-size: 0.9rem;
        font-weight: 500;
        animation: rqSlideIn 0.2s ease-out;

        &.is-success {
          border-left: 4px solid var(--rq-success);
        }

        &.is-error {
          border-left: 4px solid var(--rq-danger);
        }

        &.is-info {
          border-left: 4px solid var(--rq-orange);
        }
      }

      .rq-toast-close {
        background: transparent;
        border: none;
        color: var(--rq-text-muted);
        font-size: 1.25rem;
        line-height: 1;
        cursor: pointer;
        padding: 0 0.2rem;

        &:hover {
          color: var(--rq-text);
        }
      }

      @keyframes rqSlideIn {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class ToastContainerComponent {
  readonly toastService = inject(ToastService);
}
