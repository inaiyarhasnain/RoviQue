package com.product_service.Config;

import com.product_service.filter.JwtFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
/**
 * Spring configuration that defines infrastructure required by ProductServiceConfig.
 */
public class ProductServiceConfig {

    private JwtFilter filter;

    public ProductServiceConfig(JwtFilter filter) {
        this.filter = filter;
    }


    @Bean
    // Executes this component operation for the current request.
    public SecurityFilterChain securityFilterChain(HttpSecurity http){
        http.csrf(csrf->csrf.disable())
                .authorizeHttpRequests(
                req ->{
                    req.requestMatchers("/api/v1/product/list/categories","/api/v1/product/list/search").permitAll()
                            .requestMatchers("/api/v1/product/add").hasRole("STORE")
                            .anyRequest().authenticated();
                }
        ).httpBasic(Customizer.withDefaults()).addFilterBefore(filter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
}
