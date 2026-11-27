package com.payment_service.service;

import com.payment_service.client.OrderClient;
import com.payment_service.dto.OrderEvent;
import com.payment_service.kafka.PaymentProducer;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;

import org.springframework.stereotype.Service;

@Service
/**
 * Application service that coordinates PaymentService business operations.
 */
public class PaymentService {

    private OrderClient orderClient;
    private PaymentProducer paymentProducer;

    // Creates this PaymentService with its required collaborators.
    public PaymentService(OrderClient orderClient, PaymentProducer paymentProducer) {
        this.orderClient = orderClient;
        this.paymentProducer = paymentProducer;
    }

    // Creates the requested resource or integration payload.
    public Session createCheckoutSession(Long orderId, Long amount)
            throws StripeException {
        // Build Stripe's hosted-payment configuration rather than collecting card data in this service.
        SessionCreateParams params =
                SessionCreateParams.builder()

                        .setMode(SessionCreateParams.Mode.PAYMENT)

                        // Stripe redirects here after payment and returns the order/contact context.
                        .setSuccessUrl(
                                "http://localhost:8085/api/v1/payment/success"
                                        + "?orderId=" + orderId
                                        + "&email=customer@gmail.com"
                                        + "&mobile=%2B919876543210"
                        )

                        // Keep the cancellation path separate so an abandoned checkout changes no order state.
                        .setCancelUrl(
                                "http://localhost:8085/cancel"
                        )

                        // Retain the internal order ID in Stripe for reconciliation and webhook handling.
                        .putMetadata("orderId", orderId.toString())

                        .addLineItem(
                                SessionCreateParams.LineItem.builder()

                                        .setQuantity(1L)

                                        .setPriceData(
                                                SessionCreateParams.LineItem.PriceData.builder()

                                                        .setCurrency("USD")

                                                        .setUnitAmount(amount)

                                                        .setProductData(
                                                                SessionCreateParams.LineItem.PriceData.ProductData
                                                                        .builder()
                                                                        .setName("Order #" + orderId)
                                                                        .build()
                                                        )
                                                        .build()
                                        )
                                        .build()
                        )
                        .build();

        // Stripe returns a short-lived session containing the URL the client should open.
        return Session.create(params);
    }

    // Marks the target record with its next workflow status.
    public boolean markOrderAsPaid(
            Long orderId,
            String email,
            String mobile) {

        // First update the source-of-truth order; no success event is sent if this transition fails.
        boolean status = orderClient.updateOrderStatus(orderId);

        // Notify asynchronous consumers only after the order service confirms the update.
        if (status) {

            // Package contact details with the completed-order event for downstream consumers.
            OrderEvent event = new OrderEvent();

            event.setOrderId(orderId);
            event.setEmail(email);
            event.setMobile(mobile);
            event.setStatus("success");

            paymentProducer.sendOrderEvent(event);

            System.out.println("Payment Successful!");
            System.out.println("Order Event Published!");
        }

        return status;
    }
}

