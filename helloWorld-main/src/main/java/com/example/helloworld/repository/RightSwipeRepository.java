package com.example.helloworld.repository;

import com.example.helloworld.model.RightSwipe;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface RightSwipeRepository extends JpaRepository<RightSwipe, Long> {
    Optional<RightSwipe> findByUserIdAndPostId(Long userId, Long postId);
    Optional<RightSwipe> findByUserIdAndPostTitle(Long userId, String postTitle);
}
