package com.example.helloworld.model;

import jakarta.persistence.*;

@Entity
@Table(name = "profile")
public class Profile {
    @Id
    private String username; // Use username as primary key

    private String firstName;
    private String lastName;
    private String designation;
    private String bio;
    private String emailAddress;
    private String profilePic;

    public Profile() {}

    public Profile(String username, String firstName, String lastName, String designation, String bio, String emailAddress, String profilePic) {
        this.username = username;
        this.firstName = firstName;
        this.lastName = lastName;
        this.designation = designation;
        this.bio = bio;
        this.emailAddress = emailAddress;
        this.profilePic = profilePic;
    }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public String getEmailAddress() { return emailAddress; }
    public void setEmailAddress(String emailAddress) { this.emailAddress = emailAddress; }

    public String getProfilePic() { return profilePic; }
    public void setProfilePic(String profilePic) { this.profilePic = profilePic; }
}
