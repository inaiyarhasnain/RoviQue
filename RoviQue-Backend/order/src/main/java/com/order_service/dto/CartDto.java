package com.order_service.dto;
import java.util.List;

/**
 * Data-transfer object that carries CartDto data between application layers.
 */
public class CartDto {
    private String uuid;
    private Long userId;
    private List<CartItemDto> items;

    // Returns the current value needed by the caller.
    public String getUuid() {
        return uuid;
    }

    // Updates the value carried by this object.
    public void setUuid(String uuid) {
        this.uuid = uuid;
    }

    // Returns the current value needed by the caller.
    public Long getUserId() {
        return userId;
    }

    // Updates the value carried by this object.
    public void setUserId(Long userId) {
        this.userId = userId;
    }

    // Returns the current value needed by the caller.
    public List<CartItemDto> getItems() {
        return items;
    }

    // Updates the value carried by this object.
    public void setItems(List<CartItemDto> items) {
        this.items = items;
    }
}
