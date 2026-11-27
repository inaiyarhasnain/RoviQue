package com.product_service.repository;

import com.product_service.entity.Brand;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data repository contract for BrandRepository persistence operations.
 */
public interface BrandRepository extends JpaRepository<Brand, Integer> {
}
