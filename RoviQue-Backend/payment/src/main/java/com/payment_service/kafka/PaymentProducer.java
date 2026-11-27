package com.payment_service.kafka;


import com.payment_service.dto.OrderEvent;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
/**
 * Core component responsible for PaymentProducer behavior.
 */
public class PaymentProducer {

    private final KafkaTemplate<String, OrderEvent> kafkaTemplate;

    // All payment-completion notifications are published to this shared topic.
    private static final String TOPIC = "order-events";

    // Creates this PaymentProducer with its required collaborators.
    public PaymentProducer(
            KafkaTemplate<String, OrderEvent> kafkaTemplate) {

        this.kafkaTemplate = kafkaTemplate;
    }

    // Executes this component operation for the current request.
    public void sendOrderEvent(OrderEvent event) {
        // Key by order ID so events for the same order retain Kafka partition ordering.
        kafkaTemplate.send(
                TOPIC,
                event.getOrderId().toString(),
                event
        ).whenComplete((result, exception) -> {
            // Log the asynchronous result; publishing does not block the payment response.

            if (exception == null) {

                System.out.println(
                        "Order Event Published Successfully: "
                                + event.getOrderId()
                );

            } else {

                System.out.println(
                        "Kafka Publishing Failed: "
                                + exception.getMessage()
                );
            }
        });
    }
}
