package com.estore.estoreProject.customer.service;

import com.estore.estoreProject.customer.dto.ProfileRequest;
import com.estore.estoreProject.customer.dto.ProfileResponse;
import com.estore.estoreProject.customer.entity.Profile;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.repository.ProfileRepository;
import com.estore.estoreProject.customer.repository.UserRepository;
import com.estore.estoreProject.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;

    public ProfileService(ProfileRepository profileRepository, UserRepository userRepository) {
        this.profileRepository = profileRepository;
        this.userRepository = userRepository;
    }

    public Profile saveProfile(Profile profile) {
        return profileRepository.save(profile);
    }

    public List<Profile> getAllProfiles() {
        return profileRepository.findAll();
    }

    public Optional<Profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }

    public Optional<Profile> getProfileByUserId(Long userId) {
        return profileRepository.findByUserId(userId);
    }

    public Profile updateProfile(Long id, Profile updatedProfile) {
        Optional<Profile> existingProfile = profileRepository.findById(id);

        if (!existingProfile.isPresent()) {
            throw new ResourceNotFoundException("Profil introuvable");
        }

        Profile profile = existingProfile.get();
        profile.setPhone(updatedProfile.getPhone());
        profile.setAddress(updatedProfile.getAddress());
        profile.setCity(updatedProfile.getCity());
        profile.setCountry(updatedProfile.getCountry());

        return profileRepository.save(profile);
    }

    public ProfileResponse createProfile(Long userId, ProfileRequest request) {
        Optional<User> userOptional = userRepository.findById(userId);

        if (!userOptional.isPresent()) {
            throw new ResourceNotFoundException("Utilisateur introuvable");
        }

        Profile profile = new Profile();
        profile.setPhone(request.getPhone());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setCountry(request.getCountry());
        profile.setUser(userOptional.get());

        Profile savedProfile = profileRepository.save(profile);

        return new ProfileResponse(
                savedProfile.getId(),
                savedProfile.getUser().getId(),
                savedProfile.getPhone(),
                savedProfile.getAddress(),
                savedProfile.getCity(),
                savedProfile.getCountry()
        );
    }

    public ProfileResponse getProfileResponseByUserId(Long userId) {
        Optional<Profile> profileOptional = profileRepository.findByUserId(userId);

        if (!profileOptional.isPresent()) {
            throw new ResourceNotFoundException("Profil introuvable");
        }

        Profile profile = profileOptional.get();

        return new ProfileResponse(
                profile.getId(),
                profile.getUser().getId(),
                profile.getPhone(),
                profile.getAddress(),
                profile.getCity(),
                profile.getCountry()
        );
    }

    public ProfileResponse updateProfileResponse(Long id, ProfileRequest request) {
        Optional<Profile> existingProfile = profileRepository.findById(id);

        if (!existingProfile.isPresent()) {
            throw new ResourceNotFoundException("Profil introuvable");
        }

        Profile profile = existingProfile.get();
        profile.setPhone(request.getPhone());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setCountry(request.getCountry());

        Profile updatedProfile = profileRepository.save(profile);

        return new ProfileResponse(
                updatedProfile.getId(),
                updatedProfile.getUser().getId(),
                updatedProfile.getPhone(),
                updatedProfile.getAddress(),
                updatedProfile.getCity(),
                updatedProfile.getCountry()
        );
    }
}