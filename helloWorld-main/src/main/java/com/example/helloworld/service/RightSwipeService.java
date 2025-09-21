package com.example.helloworld.service;

import com.example.helloworld.model.RightSwipe;
import com.example.helloworld.repository.RightSwipeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class RightSwipeService {
    @Autowired
    private RightSwipeRepository repository;

    public RightSwipe saveOrUpdateRightSwipe(Long userId, Long postId, String postTitle) {
        Optional<RightSwipe> existing = repository.findByUserIdAndPostTitle(userId, postTitle);
        if (existing.isPresent()) {
            RightSwipe swipe = existing.get();
            swipe.setPostId(postId); // update postId if needed
            swipe.setSwipeTime(LocalDateTime.now()); // update swipe time
            swipe.setPostTitle(postTitle);
            return repository.save(swipe);
        } else {
            RightSwipe swipe = new RightSwipe();
            swipe.setUserId(userId);
            swipe.setPostId(postId);
            swipe.setPostTitle(postTitle);
            swipe.setSwipeTime(LocalDateTime.now());
            return repository.save(swipe);
        }
    }
}
