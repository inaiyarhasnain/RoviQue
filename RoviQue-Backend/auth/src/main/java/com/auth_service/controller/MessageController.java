package com.auth_service.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/message")
/**
 * REST controller that exposes the MessageController HTTP API.
 */
public class MessageController {

    @GetMapping("/welcome")
    // Returns the current value needed by the caller.
    public String getWelcome(){
        return "Welcome";
    }

    @GetMapping("/hello")
    // Returns the current value needed by the caller.
    public String getHello(){
        return "Hello";
    }
}
