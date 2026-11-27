package com.auth_service.entity;

import jakarta.persistence.*;

@Entity
@Table(name="user")
/**
 * JPA entity that maps the User domain data to a database table.
 */
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(nullable = false)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "username", nullable = false, unique = true)
    private String username;

    @Column(name = "email", nullable = false, unique = true)
    private String email;

    @Column(name = "password", nullable = false)
    private String password;

    @Column(name = "role", nullable = false)
    private String role;

    // Returns the current value needed by the caller.
    public String getPassword() {
        return password;
    }

    // Updates the value carried by this object.
    public void setPassword(String password) {
        this.password = password;
    }

    // Returns the current value needed by the caller.
    public String getEmail() {
        return email;
    }

    // Updates the value carried by this object.
    public void setEmail(String email) {
        this.email = email;
    }

    // Returns the current value needed by the caller.
    public String getUsername() {
        return username;
    }

    // Updates the value carried by this object.
    public void setUsername(String username) {
        this.username = username;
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
    public Long getId() {
        return id;
    }

    // Updates the value carried by this object.
    public void setId(Long id) {
        this.id = id;
    }

    // Returns the current value needed by the caller.
    public String getRole() {
        return role;
    }

    // Updates the value carried by this object.
    public void setRole(String role) {
        this.role = role;
    }
}
