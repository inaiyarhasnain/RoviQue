package com.product_service.dto;

import java.math.BigDecimal;
import java.util.LinkedHashSet;
import java.util.Set;

/**
 * Data-transfer object that carries BrandDto data between application layers.
 */
public class BrandDto {
    private Integer id;
    private String name;
    private BigDecimal price;
    private Set<SizeDto> sizes = new LinkedHashSet<>();
    private Set<ImagesDto> images = new LinkedHashSet<>();

    // Returns the current value needed by the caller.
    public Set<ImagesDto> getImages() {
        return images;
    }

    // Updates the value carried by this object.
    public void setImages(Set<ImagesDto> images) {
        this.images = images;
    }

    // Returns the current value needed by the caller.
    public Set<SizeDto> getSizes() {
        return sizes;
    }

    // Updates the value carried by this object.
    public void setSizes(Set<SizeDto> sizes) {
        this.sizes = sizes;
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

    // Returns the current value needed by the caller.
    public BigDecimal getPrice() {
        return price;
    }

    // Updates the value carried by this object.
    public void setPrice(BigDecimal price) {
        this.price = price;
    }
}
