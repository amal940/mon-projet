package com.estore.estoreProject.customer.controller;

import com.estore.estoreProject.customer.dto.UserResponse;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.repository.UserRepository;
import com.estore.estoreProject.exception.ResourceNotFoundException;
import com.estore.estoreProject.security.JwtService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;
    private final JwtService jwtService;

    public UserController(UserRepository userRepository, JwtService jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> me(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));
        return ResponseEntity.ok(new UserResponse(
                user.getId(), user.getFirstName(), user.getLastName(),
                user.getEmail(), "USER", null
        ));
    }
}
