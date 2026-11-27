package com.cart_service.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.math.BigDecimal;


@Entity
@Table(name="cart_items")
/**
 * JPA entity that maps the CartItem domain data to a database table.
 */
public class CartItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(nullable = false)
    private Long id;

    private Long productId;
    private Long brandId;
    private Integer quantity;
    private BigDecimal price;

    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "cart_id")
    private Cart cart;

    // Returns the current value needed by the caller.
    public Cart getCart() {
        return cart;
    }

    // Updates the value carried by this object.
    public void setCart(Cart cart) {
        this.cart = cart;
    }


    // Returns the current value needed by the caller.
    public Long getId() {
        return id;
    }

    // Updates the value carried by this object.
    public void setId(Long id) {
        this.id = id;

    }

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
