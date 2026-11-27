package com.order_service.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name="order_items")
/**
 * JPA entity that maps the OrderItem domain data to a database table.
 */
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(nullable = false)
    private Long id;

    private Long productId;
    private Long brandId;
    private Integer quantity;
    private BigDecimal price;

    @ManyToOne
    @JoinColumn(name = "order_id")
    private Order order;

    // Returns the current value needed by the caller.
    public Order getOrder() {
        return order;
    }

    // Updates the value carried by this object.
    public void setOrder(Order order) {
        this.order = order;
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
