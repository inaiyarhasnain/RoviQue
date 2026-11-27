package com.product_service.dto;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.product_service.entity.Brand;
import jakarta.persistence.*;

/**
 * Data-transfer object that carries ImagesDto data between application layers.
 */
public class ImagesDto {

    private Integer id;

    private String url;

    private Brand brand;

    // CHANGED: Added missing getters/setters for id and url so Jackson serializes product image URLs to the frontend.
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    // Returns the current value needed by the caller.
    public Brand getBrand() {
        return brand;
    }

    // Updates the value carried by this object.
    public void setBrand(Brand brand) {
        this.brand = brand;
    }
}
