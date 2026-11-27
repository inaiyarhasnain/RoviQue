package com.api_gateway.filter;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.core.Ordered;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.util.List;
import java.util.Map;

@Component
/**
 * Request filter component responsible for JwtAuthenticationFilter processing.
 */
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

    // CHANGED: Read AUTH_JWT_SECRET from environment with local default fallback so gateway and auth-service stay in sync.
    @Value("${AUTH_JWT_SECRET:my-super-secret-key}")
    private String secretKey;

    // Requests matching these exact paths bypass JWT validation.
    private static final List<String> openApiEndpoints = List.of(
            "/api/v1/auth/login",
            "/api/v1/auth/store_signup",
            "/api/v1/auth/customer_signup",
            "/api/v1/product/list/categories",
            "/api/v1/product/list/search"
    );

    // A protected path prefix maps to the roles that may invoke it.
    private static final Map<String, List<String>> protectedEndpointsWithRoles = Map.of(
            "/api/v1/product/add", List.of("ROLE_STORE")
    );


    @Override
    // Validates the incoming gateway request before routing it downstream.
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        // Decide access using the original path before forwarding the request.
        String requestPath = exchange.getRequest().getURI().getPath();

        // CHANGED: Allow CORS preflight OPTIONS requests through without requiring an Authorization header.
        if (exchange.getRequest().getMethod() == HttpMethod.OPTIONS) {
            return chain.filter(exchange);
        }

        // Registration and read-only public APIs bypass authentication.
        if (isPublicEndpoint(requestPath)) {
            return chain.filter(exchange);
        }

        String authHeader = exchange.getRequest().getHeaders().getFirst("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            // A protected route without a bearer token cannot be authenticated.
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }

        String token = authHeader.substring(7);

        try {
            // Verify both the token signature and its standard validity claims.
            DecodedJWT jwt = JWT.require(Algorithm.HMAC256(secretKey))
                    .build()
                    .verify(token);

            String role = jwt.getClaim("role").asString();

            System.out.println("Request path: " + requestPath);
            System.out.println("Role from token: " + role);

            if (!isAuthorized(requestPath, role)) {
                // A valid identity still receives 403 if its role is not permitted for this path.
                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }

            // Propagate the verified role so downstream services can make contextual decisions.
            exchange = exchange.mutate()
                    .request(r -> r.header("X-User-Role", role))
                    .build();

        } catch (JWTVerificationException e) {
            // Invalid or expired tokens are treated identically to missing credentials.
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }

        return chain.filter(exchange);
    }

    private boolean isPublicEndpoint(String path) {
        // Match without case sensitivity to avoid path-capitalization surprises.
        return openApiEndpoints.stream().anyMatch(path::equalsIgnoreCase);
    }

    private boolean isAuthorized(String path, String role) {
        // Paths without an explicit entry remain allowed after authentication.
        for (Map.Entry<String, List<String>> entry : protectedEndpointsWithRoles.entrySet()) {
            String protectedPath = entry.getKey();
            List<String> allowedRoles = entry.getValue();

            if (path.startsWith(protectedPath)) {
                System.out.println("Matched protected path: " + protectedPath + " | Allowed roles: " + allowedRoles);
                return allowedRoles.contains(role);
            }
        }
        return true; // Allow access if path is not protected (can be changed to false to deny by default)
    }

    @Override
    // Returns the current value needed by the caller.
    public int getOrder() {
        return -1;
    }
}
