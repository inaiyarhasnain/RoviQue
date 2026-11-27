package com.auth_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
/**
 * Spring Boot entry point for the AuthServiceApplication microservice.
 */
public class AuthServiceApplication {

	// Starts the Spring Boot application.
	public static void main(String[] args) {
		SpringApplication.run(AuthServiceApplication.class, args);
	}

}
