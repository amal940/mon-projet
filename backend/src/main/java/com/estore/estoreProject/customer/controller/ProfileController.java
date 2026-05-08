package com.estore.estoreProject.customer.controller;

import com.estore.estoreProject.customer.dto.ProfileRequest;
import com.estore.estoreProject.customer.dto.ProfileResponse;
import com.estore.estoreProject.customer.entity.Profile;
import com.estore.estoreProject.customer.service.ProfileService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<ProfileResponse> createProfile(@PathVariable Long userId,
                                                         @Valid @RequestBody ProfileRequest request) {
        ProfileResponse response = profileService.createProfile(userId, request);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<Profile>> getAllProfiles() {
        List<Profile> profiles = profileService.getAllProfiles();
        return ResponseEntity.ok(profiles);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Profile> getProfileById(@PathVariable Long id) {
        Optional<Profile> profile = profileService.getProfileById(id);

        if (profile.isPresent()) {
            return ResponseEntity.ok(profile.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ProfileResponse> getProfileByUserId(@PathVariable Long userId) {
        ProfileResponse response = profileService.getProfileResponseByUserId(userId);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProfileResponse> updateProfile(@PathVariable Long id,
                                                         @Valid @RequestBody ProfileRequest request) {
        ProfileResponse response = profileService.updateProfileResponse(id, request);
        return ResponseEntity.ok(response);
    }
}