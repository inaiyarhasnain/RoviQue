package com.product_service.filter;

import com.product_service.dto.UserDto;
import com.product_service.feign.AuthServiceFeignClient;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
/**
 * Request filter component responsible for JwtFilter processing.
 */
public class JwtFilter extends OncePerRequestFilter {


    private JwtService jwtService;

    private AuthServiceFeignClient authServiceFeignClient;

    public JwtFilter(JwtService jwtService, AuthServiceFeignClient authServiceFeignClient) {
        this.jwtService = jwtService;
        this.authServiceFeignClient = authServiceFeignClient;
    }


    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        // Read and validate a bearer token before adding an authentication to this request.
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            // Remove the HTTP scheme prefix and obtain the username from the verified JWT subject.
            String jwt = authHeader.substring(7);
            String username = jwtService.validateTokenAndRetrieveSubject(jwt);

            // Fetch the current user role from auth-service for downstream authorization decisions.
            UserDto userDto = authServiceFeignClient.getUser(username,authHeader);



            // Create Spring Security authentication with the role returned by auth-service.
            var authToken = new UsernamePasswordAuthenticationToken(
                    userDto, null, Collections.singleton(new SimpleGrantedAuthority(userDto.getRole())));

            // Include request metadata, then publish the authentication for the rest of the chain.
            authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
            SecurityContextHolder.getContext().setAuthentication(authToken);
        }


        // Continue processing after the context has been populated (or when no token was supplied).
        filterChain.doFilter(request, response);


    }
}
