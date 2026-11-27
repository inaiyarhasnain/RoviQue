package com.payment_service.controller;

import com.payment_service.service.PaymentService;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/payment")
/**
 * REST controller that exposes the PaymentController HTTP API.
 */
public class PaymentController {

    private final PaymentService paymentService;

    // Creates this PaymentController with its required collaborators.
    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/checkout/{orderId}")
    // Creates the requested resource or integration payload.
    public ResponseEntity<?> createPayment(
            @PathVariable Long orderId)
            throws StripeException {

        // Create a Stripe session and return only the client-safe values needed to redirect the buyer.
        Session session =
                paymentService.createCheckoutSession(orderId,20000L);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Checkout session created",
                        "sessionId", session.getId(),
                        "checkoutUrl", session.getUrl()
                )
        );
    }

    @GetMapping("/success")
    // Executes this component operation for the current request.
    public String paymentSuccess(@RequestParam Long orderId,
                                 @RequestParam String email,
                                 @RequestParam String mobile){

        // The success redirect triggers the order update and the Kafka notification workflow.
        boolean status = paymentService.markOrderAsPaid(orderId,email,mobile);
        return "Payment Successful for OrderId:" + orderId;
    }
}
