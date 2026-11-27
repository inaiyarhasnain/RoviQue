package com.product_service.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name="brand")
/**
 * JPA entity that maps the Brand domain data to a database table.
 */
public class Brand {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
    private BigDecimal price;

    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "product_id")
    @JsonIgnore
    private Product product;

    @JsonManagedReference
    @OneToMany(mappedBy = "brand", orphanRemoval = true)
    private Set<Size> sizes = new LinkedHashSet<>();

    @JsonManagedReference
    @OneToMany(mappedBy = "brand", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Images> images = new LinkedHashSet<>();

    // Returns the current value needed by the caller.
    public Set<Images> getImages() {
        return images;
    }

    // Updates the value carried by this object.
    public void setImages(Set<Images> images) {
        this.images = images;
    }

    // Returns the current value needed by the caller.
    public Set<Size> getSizes() {
        return sizes;
    }

    // Updates the value carried by this object.
    public void setSizes(Set<Size> sizes) {
        this.sizes = sizes;
    }

    // Returns the current value needed by the caller.
    public Product getProduct() {
        return product;
    }

    // Updates the value carried by this object.
    public void setProduct(Product product) {
        this.product = product;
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
    public String getName() {
        return name;
    }

    // Updates the value carried by this object.
    public void setName(String name) {
        this.name = name;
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
