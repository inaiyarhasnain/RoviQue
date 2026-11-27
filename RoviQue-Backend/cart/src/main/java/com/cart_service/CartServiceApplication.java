package com.cart_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
/**
 * Spring Boot entry point for the CartServiceApplication microservice.
 */
public class CartServiceApplication {

	// Starts the Spring Boot application.
	public static void main(String[] args) {
		SpringApplication.run(CartServiceApplication.class, args);
	}

}
