package com.product_service.service;

import com.product_service.dto.CategoryDto;

import java.util.List;

/**
 * Application service that coordinates CategoryService business operations.
 */
public interface CategoryService {

    // Retrieves data that matches the requested query.
    public List<CategoryDto> findAll();
    // Retrieves data that matches the requested query.
    public CategoryDto findByCategoryId();
    // Retrieves data that matches the requested query.
    public CategoryDto findByCategoryName();
}
