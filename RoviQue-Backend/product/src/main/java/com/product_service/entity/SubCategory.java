package com.product_service.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name="sub_categories")
/**
 * JPA entity that maps the SubCategory domain data to a database table.
 */
public class SubCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String name;


    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;

    @JsonManagedReference
    @OneToMany(mappedBy = "subCategory", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private Set<Product> products = new LinkedHashSet<>();

    // Returns the current value needed by the caller.
    public Set<Product> getProducts() {
        return products;
    }

    // Updates the value carried by this object.
    public void setProducts(Set<Product> products) {
        this.products = products;
    }

    // Returns the current value needed by the caller.
    public Category getCategory() {
        return category;
    }

    // Updates the value carried by this object.
    public void setCategory(Category category) {
        this.category = category;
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

}
