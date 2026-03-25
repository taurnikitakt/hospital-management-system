package com.hospital.management.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

// This class handles all JWT operations (create token, read token, validate token)
@Component
public class JwtUtil {

    // Secret key loaded from application.properties
    @Value("${jwt.secret}")
    private String secretKey;

    // Token expiry time in milliseconds (1 day)
    @Value("${jwt.expiration}")
    private long expirationTime;

    // Create signing key from our secret
    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(secretKey.getBytes());
    }

    // Generate a new JWT token after successful login
    public String generateToken(String email, String role) {
        return Jwts.builder()
                .setSubject(email)             // email stored in token
                .claim("role", role)            // role stored in token
                .setIssuedAt(new Date())        // token creation time
                .setExpiration(new Date(System.currentTimeMillis() + expirationTime))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    // Read the email from an existing token
    public String getEmailFromToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    // Read the role from an existing token
    public String getRoleFromToken(String token) {
        return (String) Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody()
                .get("role");
    }

    // Check if the token is valid and not expired
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            // Token is invalid or expired
            return false;
        }
    }
}
