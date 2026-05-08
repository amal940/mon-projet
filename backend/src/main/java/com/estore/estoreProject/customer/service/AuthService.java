package com.estore.estoreProject.customer.service;

import com.estore.estoreProject.customer.dto.LoginRequest;
import com.estore.estoreProject.customer.dto.RegisterRequest;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.repository.UserRepository;
import com.estore.estoreProject.exception.BadRequestException;
import com.estore.estoreProject.exception.EmailAlreadyExistsException;
import com.estore.estoreProject.exception.ResourceNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, BCryptPasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Email déjà utilisé");
        }
        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        return userRepository.save(user);
    }

    public User login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Email introuvable"));
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadRequestException("Mot de passe incorrect");
        }
        return user;
    }
}
