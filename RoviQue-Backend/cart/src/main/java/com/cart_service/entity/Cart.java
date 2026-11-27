package com.cart_service.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="cart")
/**
 * JPA entity that maps the Cart domain data to a database table.
 */
public class Cart {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(nullable = false)
    private Long id;

    @Column(name = "uuid", unique = true)
    private String uuid;

    private String userId;

    @JsonManagedReference
    @OneToMany(mappedBy = "cart", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CartItem> items = new ArrayList<>();

    // Returns the current value needed by the caller.
    public List<CartItem> getItems() {
        return items;
    }

    // Updates the value carried by this object.
    public void setItems(List<CartItem> items) {
        this.items = items;
    }

    // Returns the current value needed by the caller.
    public String getUserId() {
        return userId;
    }

    // Updates the value carried by this object.
    public void setUserId(String userId) {
        this.userId = userId;
    }

    // Returns the current value needed by the caller.
    public String getUuid() {
        return uuid;
    }

    // Updates the value carried by this object.
    public void setUuid(String uuid) {
        this.uuid = uuid;
    }

    // Returns the current value needed by the caller.
    public Long getId() {
        return id;
    }

    // Updates the value carried by this object.
    public void setId(Long id) {
        this.id = id;
    }
}
