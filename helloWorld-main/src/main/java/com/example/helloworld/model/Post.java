package com.example.helloworld.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "posts")
public class Post {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 300)
    private String pname;

    @Column(length = 1000)
    private String pdescription;

    @Column(length = 500)
    private String pStack;

    @Column(length = 500)
    private String pimage;

    @Column(length = 200)
    private String pCategory;

    private String username;

    @Column(name = "USER_ID", nullable = false)
    private Long userId;

    @Column(name = "CONTENT", nullable = false, length = 2000)
    private String content;

    @ManyToOne
    @JoinColumn(name = "author_id")
    private User author;

    // Transient field for swipe timestamp (not persisted to DB)
    @Transient
    private LocalDateTime swipedAt;

    public Post() {}


    public Post(Long id, String pname, String pdescription, String pStack, String pimage, String pCategory, String content, User author, Long userId) {
        this.id = id;
        this.pname = pname;
        this.pdescription = pdescription;
        this.pStack = pStack;
        this.pimage = pimage;
        this.pCategory = pCategory;
        this.content = content;
        this.author = author;
        this.userId = userId;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPname() { return pname; }
    public void setPname(String pname) { this.pname = pname; }

    public String getPdescription() { return pdescription; }
    public void setPdescription(String pdescription) { this.pdescription = pdescription; }

    public String getPStack() { return pStack; }
    public void setPStack(String pStack) { this.pStack = pStack; }

    public String getPimage() { return pimage; }
    public void setPimage(String pimage) { this.pimage = pimage; }

    public String getPCategory() { return pCategory; }
    public void setPCategory(String pCategory) { this.pCategory = pCategory; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    // Content getters and setters
    public String getContent() {
        return this.content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getUsername() {
        return this.username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public User getAuthor() {
        return this.author;
    }

    public void setAuthor(User author) {
        this.author = author;
    }

    public LocalDateTime getSwipedAt() {
        return this.swipedAt;
    }

    public void setSwipedAt(LocalDateTime swipedAt) {
        this.swipedAt = swipedAt;
    }
}
