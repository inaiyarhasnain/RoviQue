package com.order_service.repository;

import com.order_service.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data repository contract for OrderRepository persistence operations.
 */
public interface OrderRepository extends JpaRepository<Order, Long> {
}
