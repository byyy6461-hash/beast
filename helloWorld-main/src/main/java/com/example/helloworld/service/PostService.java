package com.example.helloworld.service;

import com.example.helloworld.model.Post;
import com.example.helloworld.model.User;
import com.example.helloworld.repository.PostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PostService {
    @Autowired
    private PostRepository postRepository;

    @Autowired
    private LeftSwipeService leftSwipeService;

    @Autowired
    private SwipeService swipeService;

    public Post create(Post post) {
        try {
            System.out.println("Attempting to save post: " + post);
            Post savedPost = postRepository.save(post);
            System.out.println("Successfully saved post: " + savedPost);
            return savedPost;
        } catch (Exception e) {
            System.err.println("Error saving post: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    public List<Post> findAll() {
        return postRepository.findAll();
    }

    public Optional<Post> findById(Long id) {
        return postRepository.findById(id);
    }

    public List<Post> findPostsByUser(Long userId) {
        return postRepository.findByAuthorId(userId);
    }

    // Get posts by author (own posts)
    public List<Post> findByAuthor(User author) {
        return postRepository.findAll().stream()
            .filter(post -> post.getAuthor() != null && post.getAuthor().getId().equals(author.getId()))
            .toList();
    }

    // Get posts not swiped (left or right) and not authored by user
    public List<Post> findUnswipedPostsForUser(User user) {
        List<Long> leftSwipedIds = leftSwipeService.getLeftSwipedPostIds(user);
        List<Long> rightSwipedIds = swipeService.getRightSwipedPosts(user).stream().map(s -> s.getPost().getId()).toList();
        return postRepository.findAll().stream()
            .filter(post -> post.getAuthor() != null && !post.getAuthor().getId().equals(user.getId()))
            .filter(post -> !leftSwipedIds.contains(post.getId()) && !rightSwipedIds.contains(post.getId()))
            .toList();
    }
}
