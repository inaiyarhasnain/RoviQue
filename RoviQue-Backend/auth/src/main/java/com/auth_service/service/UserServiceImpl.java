package com.auth_service.service;

import com.auth_service.dto.UserDto;
import com.auth_service.entity.User;
import com.auth_service.repository.UserRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
/**
 * Application service that coordinates UserServiceImpl business operations.
 */
public class UserServiceImpl implements UserService{
    private UserRepository userRepository;
    private PasswordEncoder passwordEncoder;

    // Creates this UserServiceImpl with its required collaborators.
    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    // Adds the requested data to the managed state.
    public UserDto addUser(UserDto userDto) {
        // Copy request fields into a persistence entity rather than storing the DTO directly.
        User user = new User();
        BeanUtils.copyProperties(userDto,user);
        // Hash the password before it reaches the database; plaintext must never be persisted.
        user.setPassword(passwordEncoder.encode(userDto.getPassword()));
        // Save the prepared entity. The current contract does not return a DTO to the controller.
        userRepository.save(user);
        return null;
    }
}
