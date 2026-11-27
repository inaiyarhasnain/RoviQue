package com.auth_service.service;


import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;


@Component
/**
 * Application service that coordinates JwtFilter business operations.
 */
public class JwtFilter extends OncePerRequestFilter {

    private JwtService jwtService;
    private CustomerUserDetailsService customerDetailService;

    // Creates this JwtFilter with its required collaborators.
    public JwtFilter(JwtService jwtService, CustomerUserDetailsService customerDetailService) {
        this.jwtService = jwtService;
        this.customerDetailService = customerDetailService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        // Extract the bearer token, if present; public routes simply continue unauthenticated.
        String token = request.getHeader("Authorization");
        if(token != null && token.startsWith("Bearer ")){
            // Verify the token and recover the username placed in its subject claim.
            String rawToken = token.substring(7);
            String username = jwtService.validateTokenAndRetriveSubject(rawToken);
            if(username!=null && SecurityContextHolder.getContext().getAuthentication()==null){
                // Load current authorities from the database instead of trusting stale token permissions.
                var userDetails = customerDetailService.loadUserByUsername(username);
                // Pair the authenticated user with the authorities used by URL authorization rules.
                var authToken = new UsernamePasswordAuthenticationToken(userDetails,null, userDetails.getAuthorities());
                // Attach request metadata for Spring Security audit and authorization support.
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                // Store the completed authentication in the per-request security context.
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }
        // Continue regardless of authentication outcome so later rules can allow or reject the request.
        filterChain.doFilter(request,response);
    }
}
