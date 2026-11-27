import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="rq-container rq-pay-page">
      <div class="rq-card rq-pay-card">
        <span class="rq-badge-coffee">Payment Status</span>
        <h1>{{ title() }}</h1>
        <p>{{ message() }}</p>
        <a routerLink="/" class="rq-btn rq-btn-primary">Return to RoviQue</a>
      </div>
    </section>
  `,
  styles: [
    `
      .rq-pay-page {
        padding-block: 4rem;
        display: flex;
        justify-content: center;
      }

      .rq-pay-card {
        max-width: 520px;
        width: 100%;
        padding: 2.5rem;
        text-align: center;
        border-top: 4px solid var(--rq-orange);

        h1 {
          margin: 0.85rem 0 0.5rem;
        }

        p {
          color: var(--rq-sand);
          margin-bottom: 1.5rem;
        }
      }
    `,
  ],
})
export class PaymentSuccessComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly orderService = inject(OrderService);

  readonly title = signal('Payment Confirmed');
  readonly message = signal('Thank you for shopping with RoviQue.');

  ngOnInit(): void {
    const orderId = Number(this.route.snapshot.queryParamMap.get('orderId'));
    const email = this.route.snapshot.queryParamMap.get('email') ?? '';
    const mobile = this.route.snapshot.queryParamMap.get('mobile') ?? '';

    if (orderId) {
      this.orderService.confirmPaymentSuccess(orderId, email, mobile).subscribe({
        next: (msg) => this.message.set(msg),
        error: () => this.message.set(`Order #${orderId} payment recorded.`),
      });
    }
  }
}
