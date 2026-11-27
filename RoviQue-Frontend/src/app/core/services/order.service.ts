import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CheckoutSessionResponse, PlaceOrderResponse } from '../models/commerce.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);

  placeOrder(cartUuid: string): Observable<PlaceOrderResponse> {
    const headers = new HttpHeaders({ 'X-CART-ID': cartUuid });
    return this.http.post<PlaceOrderResponse>('/api/v1/order/place', {}, { headers });
  }

  markOrderCompleted(orderId: number): Observable<boolean> {
    return this.http.put<boolean>(`/api/v1/order/${orderId}`, {});
  }

  createStripeCheckout(orderId: number): Observable<CheckoutSessionResponse> {
    return this.http.post<CheckoutSessionResponse>(`/api/v1/payment/checkout/${orderId}`, {});
  }

  confirmPaymentSuccess(orderId: number, email: string, mobile = ''): Observable<string> {
    const params = new HttpParams()
      .set('orderId', String(orderId))
      .set('email', email)
      .set('mobile', mobile);
    return this.http.get('/api/v1/payment/success', {
      params,
      responseType: 'text',
    });
  }
}
