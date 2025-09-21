package com.example.helloworld.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.helloworld.model.Post;
import com.example.helloworld.model.User;
import com.example.helloworld.service.PostService;
import com.example.helloworld.service.UserService;

@RestController
@RequestMapping("/api/posts")
public class PostController {
    @Autowired
    private PostService postService;
    @Autowired
    private UserService userService;

    @PostMapping
    public Post create(@RequestBody Post post, @RequestParam Long authorId) {
        try {
            System.out.println("Received post data: " + post);
            System.out.println("Author ID: " + authorId);
            
            // Guarantee content is always set
            System.out.println("Content before check: " + post.getContent());
            if (post.getContent() == null || post.getContent().trim().isEmpty()) {
                System.out.println("Setting default content");
                post.setContent("No content provided.");
            }
            System.out.println("Content after check: " + post.getContent());
            
            User author = userService.findById(authorId)
                .orElseThrow(() -> new RuntimeException("User not found with ID: " + authorId));
            
            post.setAuthor(author);
            post.setUsername(author.getUsername());
            // Set userId for DB constraint
            post.setUserId(author.getId());
            
            Post savedPost = postService.create(post);
            System.out.println("Successfully created post: " + savedPost);
            return savedPost;
        } catch (Exception e) {
            System.err.println("Error creating post: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    @GetMapping("/feed")
    public List<Post> feed(@RequestParam Long userId) {
        User user = userService.findById(userId).orElseThrow();
        return postService.findUnswipedPostsForUser(user);
    }

    @GetMapping("/user/{userId}")
    public List<Post> getPostsByUser(@PathVariable Long userId) {
        return postService.findPostsByUser(userId);
    }
}
