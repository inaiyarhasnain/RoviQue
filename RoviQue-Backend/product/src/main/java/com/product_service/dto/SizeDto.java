package com.product_service.dto;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.product_service.entity.Brand;
import jakarta.persistence.*;

/**
 * Data-transfer object that carries SizeDto data between application layers.
 */
public class SizeDto {
    private Integer id;
    private String size;
    private String quantity;
    private Brand brand;

    // Returns the current value needed by the caller.
    public Brand getBrand() {
        return brand;
    }

    // Updates the value carried by this object.
    public void setBrand(Brand brand) {
        this.brand = brand;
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
    public String getSize() {
        return size;
    }

    // Updates the value carried by this object.
    public void setSize(String size) {
        this.size = size;
    }

    // Returns the current value needed by the caller.
    public String getQuantity() {
        return quantity;
    }

    // Updates the value carried by this object.
    public void setQuantity(String quantity) {
        this.quantity = quantity;
    }
}
