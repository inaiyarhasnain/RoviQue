
package com.order_service.controller;

import com.order_service.entity.Order;
import com.order_service.service.OrderService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/order")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Place a new order
    @PostMapping("/place")
    public ResponseEntity<?> placeOrder(
            @RequestHeader("X-CART-ID") String uuid) {

        Order order = orderService.placeOrder(uuid);

        return ResponseEntity.ok(Map.of(
                "message", "Order placed successfully",
                "orderId", order.getId(),
                "totalAmount", order.getTotalAmount()
        ));
    }

    // Update order status after successful payment
    @PutMapping("/{orderId}")
    public boolean updateOrderStatus(
            @PathVariable("orderId") long orderId) {

        return orderService.markOrderStatus(orderId);
    }
}
