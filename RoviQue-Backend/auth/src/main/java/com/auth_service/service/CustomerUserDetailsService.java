package com.auth_service.service;

import com.auth_service.entity.User;
import com.auth_service.repository.UserRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

/*
Create StudentDetailService which implement UserDetailsService present
in spring boot security which has abstact method(loadUserByUsername) which
 need to be implement
 */

@Service
/**
 * Application service that coordinates CustomerUserDetailsService business operations.
 */
public class CustomerUserDetailsService implements UserDetailsService {

    //To get username from database we need to create userRepository
    private UserRepository userRepository;

    // Creates this CustomerUserDetailsService with its required collaborators.
    public CustomerUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    //username will be supplied to this via DaoAuthentication
    @Override
    // Loads the requested security or domain details.
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        //It will give me user object
        //this User is entity
        User user = userRepository.findByUsername(username);
        //this User is UserDetails
        return new org.springframework.security.core.userdetails.User(user.getUsername(),user.getPassword(), Collections.singleton(new SimpleGrantedAuthority(user.getRole())));
    }
}
