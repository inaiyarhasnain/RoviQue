package com.product_service.service;

import com.product_service.dto.CategoryDto;
import com.product_service.entity.Category;
import com.product_service.mapper.CategoryMapper;
import com.product_service.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
/**
 * Application service that coordinates CategoryServiceImpl business operations.
 */
public class CategoryServiceImpl implements CategoryService{

    private CategoryRepository categoryRepository;

    // Creates this CategoryServiceImpl with its required collaborators.
    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }


    @Override
    // Retrieves data that matches the requested query.
    public List<CategoryDto> findAll() {
        // Read all entities and map them individually to prevent JPA details leaking to callers.
        List<Category> categories = categoryRepository.findAll();
        List<CategoryDto> dtoList = new ArrayList<>();
        // Preserve the repository ordering while converting each category.
        for(Category c:categories){
            CategoryDto categoryDto = CategoryMapper.convertCategoryToDto(c);
            dtoList.add(categoryDto);
        }
        return dtoList;
    }

    @Override
    // Retrieves data that matches the requested query.
    public CategoryDto findByCategoryId() {
        return null;
    }

    @Override
    // Retrieves data that matches the requested query.
    public CategoryDto findByCategoryName() {
        return null;
    }
}
