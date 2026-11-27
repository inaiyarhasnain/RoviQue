package com.product_service.repository;

import com.product_service.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data repository contract for CategoryRepository persistence operations.
 */
public interface CategoryRepository extends JpaRepository<Category, Integer> {
}
