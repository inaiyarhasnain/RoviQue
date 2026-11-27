
package com.order_service.service;

import com.order_service.client.CartFeignClient;
import com.order_service.dto.CartDto;
import com.order_service.dto.CartItemDto;
import com.order_service.entity.Order;
import com.order_service.entity.OrderItem;
import com.order_service.repository.OrderRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class OrderService {

    private final CartFeignClient cartFeignClient;
    private final OrderRepository orderRepository;

    public OrderService(
            CartFeignClient cartFeignClient,
            OrderRepository orderRepository) {

        this.cartFeignClient = cartFeignClient;
        this.orderRepository = orderRepository;
    }

    // Create and place an order
    public Order placeOrder(String uuid) {

        // Fetch cart details
        CartDto cart = cartFeignClient.getCart(uuid);

        // Validate cart
        if (cart == null ||
                cart.getItems() == null ||
                cart.getItems().isEmpty()) {

            throw new RuntimeException("Cart is empty");
        }

        // Create new order
        Order order = new Order();

        order.setCartUuid(uuid);
        order.setUserId(cart.getUserId());
        order.setStatus("CREATED");

        BigDecimal total = BigDecimal.ZERO;

        // Convert cart items into order items
        for (CartItemDto cartItem : cart.getItems()) {

            OrderItem orderItem = new OrderItem();

            orderItem.setProductId(cartItem.getProductId());
            orderItem.setBrandId(cartItem.getBrandId());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPrice(cartItem.getPrice());

            orderItem.setOrder(order);

            order.getItems().add(orderItem);

            total = total.add(
                    cartItem.getPrice().multiply(
                            BigDecimal.valueOf(cartItem.getQuantity())
                    )
            );
        }

        order.setTotalAmount(total);

        // Save order
        Order savedOrder = orderRepository.save(order);

        // Clear cart after successful order creation
        cartFeignClient.clearCart(uuid);

        return savedOrder;
    }

    // Update order status after successful payment
    @Transactional
    public boolean markOrderStatus(long orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Order not found with ID: " + orderId
                        )
                );

        order.setStatus("Completed");

        orderRepository.save(order);

        return true;
    }
}
