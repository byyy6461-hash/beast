package com.example.helloworld.controller;

import com.example.helloworld.model.*;
import com.example.helloworld.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;
import java.util.ArrayList;
import java.util.stream.Collectors;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/swipes")
public class SwipeController {

    @Autowired
    private SwipeService swipeService;

    @Autowired
    private UserService userService;

    @Autowired
    private PostService postService;

    @PostMapping
    public Swipe swipe(
            @RequestParam Long userId,
            @RequestParam Long postId,
            @RequestParam Swipe.SwipeDirection direction,
            @RequestParam(required = false) String swipedAt // receive ISO string from frontend
    ) {
        User user = userService.findById(userId).orElseThrow();
        Post post = postService.findAll().stream()
                .filter(p -> p.getId().equals(postId))
                .findFirst()
                .orElseThrow();

        Swipe swipe = swipeService.swipe(user, post, direction);

        // Convert frontend ISO string to LocalDateTime if provided
        LocalDateTime timestamp;
        if (swipedAt != null) {
            // Handle ISO format with 'Z' timezone by converting to LocalDateTime
            if (swipedAt.endsWith("Z")) {
                timestamp = java.time.Instant.parse(swipedAt).atZone(java.time.ZoneId.systemDefault()).toLocalDateTime();
            } else {
                timestamp = LocalDateTime.parse(swipedAt);
            }
        } else {
            timestamp = LocalDateTime.now();
        }
        swipe.setSwipedAt(timestamp);

        return swipeService.save(swipe); // Save and return
    }

    @GetMapping("/inbox")
    public List<Post> inbox(@RequestParam Long userId) {
        try {
            Optional<User> userOpt = userService.findById(userId);
            if (userOpt.isEmpty()) {
                return new ArrayList<>(); // Return empty list if user not found
            }
            
            User user = userOpt.get();
            List<Swipe> rightSwipes = swipeService.getRightSwipedPosts(user);
            
            return rightSwipes.stream()
                    .map(swipe -> {
                        Post post = swipe.getPost();
                        if (post != null) {
                            post.setSwipedAt(swipe.getSwipedAt());
                        }
                        return post;
                    })
                    .filter(post -> post != null) // Filter out null posts
                    .collect(Collectors.toList());
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>(); // Return empty list on error instead of throwing
        }
    }

    @GetMapping
    public List<Swipe> getSwipes(@RequestParam Long userId) {
        User user = userService.findById(userId).orElseThrow();
        return swipeService.getAllSwipes(user);
    }
}
