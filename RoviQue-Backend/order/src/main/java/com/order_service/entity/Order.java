package com.order_service.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table(name="orders")
/**
 * JPA entity that maps the Order domain data to a database table.
 */
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(nullable = false)
    private Long id;

    private String cartUuid;
    private Long userId;
    private BigDecimal totalAmount;
    private String status;
    private LocalDateTime createdAt = LocalDateTime.now();

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    // Returns the current value needed by the caller.
    public List<OrderItem> getItems() {
        return items;
    }

    // Updates the value carried by this object.
    public void setItems(List<OrderItem> items) {
        this.items = items;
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
    public String getCartUuid() {
        return cartUuid;
    }

    // Updates the value carried by this object.
    public void setCartUuid(String cartUuid) {
        this.cartUuid = cartUuid;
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
    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    // Updates the value carried by this object.
    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    // Returns the current value needed by the caller.
    public String getStatus() {
        return status;
    }

    // Updates the value carried by this object.
    public void setStatus(String status) {
        this.status = status;
    }

    // Returns the current value needed by the caller.
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // Updates the value carried by this object.
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
