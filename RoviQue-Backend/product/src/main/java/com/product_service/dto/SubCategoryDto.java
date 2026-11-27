package com.product_service.dto;

import java.util.LinkedHashSet;
import java.util.Set;

/**
 * Data-transfer object that carries SubCategoryDto data between application layers.
 */
public class SubCategoryDto {
    private Integer id;
    private String name;
    private CategoryDto category;

    // Returns the current value needed by the caller.
    public CategoryDto getCategory() {
        return category;
    }

    // Updates the value carried by this object.
    public void setCategory(CategoryDto category) {
        this.category = category;
    }


    // Returns the current value needed by the caller.
    public Integer getId() {
        return id;
    }

    // Updates the value carried by this object.
    public void setId(Integer id) {
        this.id = id;
    }

    // Returns the current value needed by the caller.
    public String getName() {
        return name;
    }

    // Updates the value carried by this object.
    public void setName(String name) {
        this.name = name;
    }
}
