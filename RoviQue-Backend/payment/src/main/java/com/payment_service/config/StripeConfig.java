package com.payment_service.config;
import com.stripe.Stripe;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PostConstruct;

@Configuration
/**
 * Spring configuration that defines infrastructure required by StripeConfig.
 */
public class StripeConfig {

    @Value("${stripe.secret.key}")
    private String secretKey;

    @PostConstruct
    // Executes this component operation for the current request.
    public void init() {
        Stripe.apiKey = secretKey;
    }
}
