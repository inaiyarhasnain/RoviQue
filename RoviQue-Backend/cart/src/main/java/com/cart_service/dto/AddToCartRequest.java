package com.cart_service.dto;

import java.math.BigDecimal;

/**
 * Data-transfer object that carries AddToCartRequest data between application layers.
 */
public class AddToCartRequest {
    private Long productId;
    private Long brandId;
    private Integer quantity;
    private BigDecimal price;

    // Returns the current value needed by the caller.
    public Long getProductId() {
        return productId;
    }

    // Updates the value carried by this object.
    public void setProductId(Long productId) {
        this.productId = productId;
    }

    // Returns the current value needed by the caller.
    public Long getBrandId() {
        return brandId;
    }

    // Updates the value carried by this object.
    public void setBrandId(Long brandId) {
        this.brandId = brandId;
    }

    // Returns the current value needed by the caller.
    public Integer getQuantity() {
        return quantity;
    }

    // Updates the value carried by this object.
    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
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
