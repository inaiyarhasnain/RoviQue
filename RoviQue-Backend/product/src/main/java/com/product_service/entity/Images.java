package com.product_service.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

@Entity
@Table(name="images")
/**
 * JPA entity that maps the Images domain data to a database table.
 */
public class Images {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    // Returns the current value needed by the caller.
    public String getUrl() {
        return url;
    }

    // Updates the value carried by this object.
    public void setUrl(String url) {
        this.url = url;
    }

    // Returns the current value needed by the caller.
    public Integer getId() {
        return id;
    }

    // Updates the value carried by this object.
    public void setId(Integer id) {
        this.id = id;
    }

    @Column(name="url", length=2000)
    private String url;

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
}
