
package com.notificationservice.controller;

import com.notificationservice.dto.OrderEvent;
import com.notificationservice.kafka.NotificationConsumer;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
public class OrderController {

    private final NotificationConsumer notificationConsumer;

    @PostMapping("/order")
    public ResponseEntity<String> sendOrderNotification(
            @RequestBody OrderEvent event) {

        notificationConsumer.consumeOrderEvent(event);

        return ResponseEntity.ok(
                "Order notification processed successfully"
        );
    }
}
