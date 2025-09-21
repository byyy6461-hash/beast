package com.example.helloworld.controller;

import com.example.helloworld.model.RightSwipe;
import com.example.helloworld.service.RightSwipeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/right-swipes")
public class RightSwipeController {
    @Autowired
    private RightSwipeService service;

    @PostMapping
    public ResponseEntity<RightSwipe> rightSwipe(@RequestBody Map<String, Object> payload) {
        Long userId = Long.valueOf(payload.get("userId").toString());
        Long postId = Long.valueOf(payload.get("postId").toString());
        String postTitle = payload.get("postTitle").toString();
        RightSwipe swipe = service.saveOrUpdateRightSwipe(userId, postId, postTitle);
        return ResponseEntity.ok(swipe);
    }
}
