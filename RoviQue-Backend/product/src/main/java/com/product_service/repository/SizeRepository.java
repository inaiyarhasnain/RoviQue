package com.product_service.repository;

import com.product_service.entity.Size;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data repository contract for SizeRepository persistence operations.
 */
public interface SizeRepository extends JpaRepository<Size, Integer> {
}
