package com.cart_service.repository;

import com.cart_service.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.scheduling.support.SimpleTriggerContext;

import java.util.Optional;

/**
 * Spring Data repository contract for CartRepository persistence operations.
 */
public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUuid(String uuid);
}
