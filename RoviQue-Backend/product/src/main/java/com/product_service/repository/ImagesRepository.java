package com.product_service.repository;

import com.product_service.entity.Images;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data repository contract for ImagesRepository persistence operations.
 */
public interface ImagesRepository extends JpaRepository<Images, Integer> {
}
