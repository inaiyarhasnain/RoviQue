package com.auth_service.config;


import com.auth_service.service.CustomerUserDetailsService;
import com.auth_service.service.JwtFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
/**
 * Spring configuration that defines infrastructure required by AppSecurityConfig.
 */
public class AppSecurityConfig {

    @Autowired
    private CustomerUserDetailsService customerUserDetailsService;

    @Autowired
    private JwtFilter filter;

    // These routes are deliberately accessible without a JWT (registration, login, and service tooling).
    String[] publicEndpoints = {
            "/api/v1/auth/store_signup",
            "/api/v1/auth/customer_signup",
            "/api/v1/auth/login",
            "/api/v1/auth/update-password",
            "/v3/api-docs/**",
            "/swagger-ui/**",
            "/swagger-ui.html",
            "/swagger-resources/**",
            "/webjars/**",
            "/actuator/**",
            "/eureka/**"
    };

    @Bean
    // Returns the current value needed by the caller.
    public PasswordEncoder getEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    // Executes this component operation for the current request.
    public AuthenticationManager authManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    // Creates the username/password authentication provider.
    public AuthenticationProvider authProvider() {
        // Connect database-backed user lookup with BCrypt password comparison.
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();

        authProvider.setUserDetailsService(customerUserDetailsService);
        authProvider.setPasswordEncoder(getEncoder());

        return authProvider;
    }

    @Bean
    // Builds the HTTP authorization rules and JWT filter order.
    public SecurityFilterChain securityConfig(HttpSecurity https) throws Exception{
        // Disable CSRF because this API is stateless and authenticates requests with bearer tokens.
        https.csrf(csrf->csrf.disable()).authorizeHttpRequests( req -> {
                    req.requestMatchers(publicEndpoints)
                            .permitAll()
                            .requestMatchers("/api/v1/auth/**").hasAnyRole("STORE","CUSTOMER")
                            .anyRequest()
                            .authenticated();
                }) .authenticationProvider(authProvider())
                // Populate the security context from a valid JWT before username/password processing.
                .addFilterBefore(filter, UsernamePasswordAuthenticationFilter.class);

        return https.build();
    }


}
