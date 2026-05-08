package com.estore.estoreProject.customer.controller;

import com.estore.estoreProject.customer.dto.LoginRequest;
import com.estore.estoreProject.customer.dto.RegisterRequest;
import com.estore.estoreProject.customer.dto.UserResponse;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.service.AuthService;
import com.estore.estoreProject.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request) {
        User user = authService.register(request);
        String token = jwtService.generateToken(user.getId(), user.getEmail(), "USER");
        return ResponseEntity.ok(toResponse(user, token));
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@Valid @RequestBody LoginRequest request) {
        User user = authService.login(request);
        String token = jwtService.generateToken(user.getId(), user.getEmail(), "USER");
        return ResponseEntity.ok(toResponse(user, token));
    }

    private UserResponse toResponse(User user, String token) {
        return new UserResponse(
            user.getId(),
            user.getFirstName(),
            user.getLastName(),
            user.getEmail(),
            "USER",
            token
        );
    }
}
