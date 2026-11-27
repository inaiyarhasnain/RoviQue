package com.cart_service.repository;

import com.cart_service.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data repository contract for CartItemRepository persistence operations.
 */
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
}
