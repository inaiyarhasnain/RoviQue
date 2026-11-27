package com.auth_service.service;

import com.auth_service.dto.UserDto;

/**
 * Application service that coordinates UserService business operations.
 */
public interface UserService {
    // Adds the requested data to the managed state.
    public UserDto addUser(UserDto userDto);
}
