package com.auth_service.service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
/**
 * Application service that coordinates JwtService business operations.
 */
public class JwtService {
    private static final String SECRET_KEY = "my-super-secret-key";
    private static final long EXPIRATION_TIME = 86400000;  //1 day

    //it will just generate token for the user which we can see  in AuthController(/login) response.setData(token).
    public String generateToken(String username, String role){
        return JWT.create()
                .withSubject(username)
                .withClaim("role",role)
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis()+EXPIRATION_TIME))
                .sign(Algorithm.HMAC256(SECRET_KEY));
    }

    // Validates supplied input and returns the verified result.
    public String validateTokenAndRetriveSubject(String token){
        return JWT.require(Algorithm.HMAC256(SECRET_KEY)).
                build().
                verify(token).
                getSubject();
    }
}
