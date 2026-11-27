package com.auth_service.dto;

/**
 * Data-transfer object that carries LoginDto data between application layers.
 */
public class LoginDto {

    private String username;

    private String password;

    // Returns the current value needed by the caller.
    public String getPassword() {
        return password;
    }

    // Updates the value carried by this object.
    public void setPassword(String password) {
        this.password = password;
    }

    // Returns the current value needed by the caller.
    public String getUsername() {
        return username;
    }

    // Updates the value carried by this object.
    public void setUsername(String username) {
        this.username = username;
    }

}
