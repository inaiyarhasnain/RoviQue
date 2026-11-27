package com.product_service.dto;

import java.util.LinkedHashSet;
import java.util.Set;

/**
 * Data-transfer object that carries ProductDto data between application layers.
 */
public class ProductDto {

    private Integer id;
    private String name;
    private SubCategoryDto subCategory;
    private Set<BrandDto> brands = new LinkedHashSet<>();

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

    // Returns the current value needed by the caller.
    public SubCategoryDto getSubCategory() {
        return subCategory;
    }

    // Updates the value carried by this object.
    public void setSubCategory(SubCategoryDto subCategory) {
        this.subCategory = subCategory;
    }

    // Returns the current value needed by the caller.
    public Set<BrandDto> getBrands() {
        return brands;
    }

    // Updates the value carried by this object.
    public void setBrands(Set<BrandDto> brands) {
        this.brands = brands;
    }
}
