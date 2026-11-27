package com.product_service.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name="products")
/**
 * JPA entity that maps the Product domain data to a database table.
 */
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;

    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "sub_category_id")
    @JsonIgnore
    private SubCategory subCategory;

    @JsonManagedReference
    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Brand> brands = new LinkedHashSet<>();

    // Returns the current value needed by the caller.
    public Set<Brand> getBrands() {
        return brands;
    }

    // Updates the value carried by this object.
    public void setBrands(Set<Brand> brands) {
        this.brands = brands;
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
    public Integer getId() {
        return id;
    }

    // Updates the value carried by this object.
    public void setId(Integer id) {
        this.id = id;
    }

    // Returns the current value needed by the caller.
    public SubCategory getSubCategory() {
        return subCategory;
    }

    // Updates the value carried by this object.
    public void setSubCategory(SubCategory subCategory) {
        this.subCategory = subCategory;
    }

}
