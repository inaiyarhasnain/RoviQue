package com.product_service.dto;

/**
 * Data-transfer object that carries CategoryDto data between application layers.
 */
public class CategoryDto {
    private long id;
    private String name;

    // Returns the current value needed by the caller.
    public long getId() {
        return id;
    }

    // Updates the value carried by this object.
    public void setId(long id) {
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
