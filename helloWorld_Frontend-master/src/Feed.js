import React, { useState, useEffect } from "react";
import Post from "./Components/Feed/Post";
import { fetchPosts } from "./api/posts";
import { swipePost } from "./api/swipes";
import { leftSwipePost } from "./api/leftSwipes";
import { useAuth } from "./AuthContext";
import { useAppContext } from "./AppContext";

const Feed = ({ onRightSwipe, onLeftSwipe }) => {
  const [posts, setPosts] = useState([]);
  const [index, setIndex] = useState(0);
  const [leftSwiped, setLeftSwiped] = useState([]);
  const { user } = useAuth();
  const { addRightSwipedPost } = useAppContext();

  useEffect(() => {
    const fetchPosts = async () => {
      if (!user || !user.id) return;
      
      try {
        const fetchedPosts = await fetchPosts();
        setPosts(fetchedPosts);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        setPosts([]);
      }
    };
    
    fetchPosts();
  }, [user]);

  const handleRightSwipe = async () => {
    const post = posts[index];
    const swipeTime = new Date().toISOString();
  
    // Save in context/state with timestamp
    addRightSwipedPost({ ...post, swipedAt: swipeTime });
  
    try {
      await swipePost({
        postId: post.id,
        userId: user.id,
        direction: "RIGHT",
        swipedAt: swipeTime
      });
    } catch (err) {
      console.error("Failed to save right swipe:", err);
    }
  
    if (onRightSwipe) onRightSwipe(post, user);
  
    // Remove the post from current list
    setPosts(prev => prev.filter((p, i) => i !== index));
  
    // Adjust index
    if (posts.length === 1) {
      setIndex(0);
    } else if (index < posts.length - 1) {
      setIndex(index);
    } else {
      setIndex(0);
    }
  };

  const handleLeftSwipe = async () => {
    const post = posts[index];
    setLeftSwiped((prev) => [...prev, post.id]);
    
    try {
      await leftSwipePost({
        postId: post.id,
        userId: user.id,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      console.error("Failed to save left swipe:", err);
    }
    
    if (onLeftSwipe) onLeftSwipe(post, user);
    goToNext();
  };

  // Only show posts not left-swiped in current session
  const visiblePosts = posts.filter((p) => !leftSwiped.includes(p.id));
  const currentPost = visiblePosts[index] || null;

  function goToNext() {
    if (index < visiblePosts.length - 1) setIndex(index + 1);
    else if (visiblePosts.length > 0) setIndex(visiblePosts.length - 1);
  }

  function goToPrev() {
    if (index > 0) setIndex(index - 1);
  }

  return (
    <div className="flex flex-col h-full min-h-screen bg-gray-50">
      <div className="flex-1 flex items-center justify-center p-4 w-full">
        <div className="w-full max-w-md">
          {currentPost ? (
            <Post
              post={currentPost}
              onRightSwipe={handleRightSwipe}
              onLeftSwipe={handleLeftSwipe}
            />
          ) : (
            <div className="text-center text-gray-500 text-xl py-20">No more posts to show.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Feed;