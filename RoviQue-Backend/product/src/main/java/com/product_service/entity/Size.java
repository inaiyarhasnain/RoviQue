package com.product_service.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name="size")
/**
 * JPA entity that maps the Size domain data to a database table.
 */
public class Size {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String size;
    private String quantity;

    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "brand_id")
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
