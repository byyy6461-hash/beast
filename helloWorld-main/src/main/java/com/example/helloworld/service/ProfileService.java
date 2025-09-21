package com.example.helloworld.service;

import com.example.helloworld.model.Profile;
import com.example.helloworld.repository.ProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProfileService {
    @Autowired
    private ProfileRepository profileRepository;


    public Profile saveOrUpdate(Profile profile) {
        Profile existing = profileRepository.findByUsername(profile.getUsername());
        if (existing != null) {
            // Update fields
            existing.setFirstName(profile.getFirstName());
            existing.setLastName(profile.getLastName());
            existing.setDesignation(profile.getDesignation());
            existing.setBio(profile.getBio());
            existing.setEmailAddress(profile.getEmailAddress());
            existing.setProfilePic(profile.getProfilePic());
            return profileRepository.save(existing);
        } else {
            return profileRepository.save(profile);
        }
    }

    public Optional<Profile> findByUsername(String username) {
        Profile profile = profileRepository.findByUsername(username);
        return Optional.ofNullable(profile);
    }

    public List<Profile> getAllProfiles() {
        return profileRepository.findAll();
    }

    // Add more methods as needed
}
