package com.product_service.dto;

/**
 * Data-transfer object that carries UserDto data between application layers.
 */
public class UserDto {

    private long id;

    private String name;

    private String username;

    private String email;

    private String password;

    private String role;

    // Returns the current value needed by the caller.
    public long getId() {
        return id;
    }

    // Updates the value carried by this object.
    public void setId(long id) {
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
    public String getUsername() {
        return username;
    }

    // Updates the value carried by this object.
    public void setUsername(String username) {
        this.username = username;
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
    public String getPassword() {
        return password;
    }

    // Updates the value carried by this object.
    public void setPassword(String password) {
        this.password = password;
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
