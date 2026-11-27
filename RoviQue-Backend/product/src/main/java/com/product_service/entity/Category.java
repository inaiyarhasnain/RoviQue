package com.product_service.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name="categories")
/**
 * JPA entity that maps the Category domain data to a database table.
 */
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String name;

    @JsonManagedReference
    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<SubCategory> subCategories = new LinkedHashSet<>();

    // Returns the current value needed by the caller.
    public Set<SubCategory> getSubCategories() {
        return subCategories;
    }

    // Updates the value carried by this object.
    public void setSubCategories(Set<SubCategory> subCategories) {
        this.subCategories = subCategories;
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
