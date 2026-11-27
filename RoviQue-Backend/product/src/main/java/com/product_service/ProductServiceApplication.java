package com.product_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
@EnableDiscoveryClient
/**
 * Spring Boot entry point for the ProductServiceApplication microservice.
 */
public class ProductServiceApplication {

	// Starts the Spring Boot application.
	public static void main(String[] args) {

		SpringApplication.run(ProductServiceApplication.class, args);
	}
}
