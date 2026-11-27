
package com.notificationservice.kafka;

import com.notificationservice.dto.OrderEvent;
import com.notificationservice.dto.SmsRequest;
import com.notificationservice.service.EmailService;
import com.notificationservice.service.SmsService;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class NotificationConsumer {

    private final EmailService emailService;
    private final SmsService smsService;

    public NotificationConsumer(
            EmailService emailService,
            SmsService smsService) {

        this.emailService = emailService;
        this.smsService = smsService;
    }

    @KafkaListener(
            topics = "order-events",
            groupId = "notification-group"
    )
    public void consumeOrderEvent(OrderEvent event) {

        System.out.println(
                "Order Event Received: " + event.getOrderId()
        );

        boolean orderSuccess =
                "success".equalsIgnoreCase(event.getStatus());

        String subject = orderSuccess
                ? "Order Confirmation - RoviQue"
                : "Order Failed - RoviQue";

        String emailBody;
        String smsBody;

        if (orderSuccess) {

            emailBody = "Hello,\n\n"
                    + "Your order has been placed successfully.\n\n"
                    + "Order ID: " + event.getOrderId() + "\n"
                    + "Order Status: " + event.getStatus() + "\n\n"
                    + "Thank you for shopping with RoviQue!";

            smsBody = "RoviQue: Your order #" + event.getOrderId()
                    + " has been placed successfully.";

        } else {

            emailBody = "Hello,\n\n"
                    + "Unfortunately, your order could not be placed.\n\n"
                    + "Order ID: " + event.getOrderId() + "\n"
                    + "Order Status: " + event.getStatus() + "\n\n"
                    + "Please try placing your order again.";

            smsBody = "RoviQue: Your order #" + event.getOrderId()
                    + " could not be placed. Please try again.";
        }

        // 1. Email Notification
        try {

            emailService.sendEmail(
                    event.getEmail(),
                    subject,
                    emailBody
            );

            System.out.println(
                    "Order email processed successfully!"
            );

        } catch (Exception e) {

            System.err.println(
                    "Email notification failed: " + e.getMessage()
            );
        }

        // 2. SMS Notification
        try {

            SmsRequest smsRequest = new SmsRequest(
                    event.getMobile(),
                    smsBody
            );

            smsService.sendSms(smsRequest);

            System.out.println(
                    "Order SMS processed successfully!"
            );

        } catch (Exception e) {

            System.err.println(
                    "SMS notification failed: " + e.getMessage()
            );
        }

        System.out.println(
                "Order notification processing completed: "
                        + event.getOrderId()
        );
    }
}
