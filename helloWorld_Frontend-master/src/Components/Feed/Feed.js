import React, { useState, useEffect } from "react";
import Post from "./Post";
import { fetchFilteredPosts } from "../../api/posts";
import { swipePost } from "../../api/swipes";
import { leftSwipePost } from "../../api/leftSwipes";
import { useAuth } from "../../AuthContext";
import { useAppContext } from "../../AppContext";

const Feed = ({ onRightSwipe, onLeftSwipe }) => {
  const [posts, setPosts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationDirection, setAnimationDirection] = useState('');
  const { user } = useAuth();
  const { addRightSwipedPost } = useAppContext();

  useEffect(() => {
    const fetchPosts = async () => {
      if (!user || !user.id) return;
      
      try {
        const fetchedPosts = await fetchFilteredPosts(user.id);
        setPosts(fetchedPosts);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        setPosts([]);
      }
    };
    
    fetchPosts();
  }, [user]);

  const handleRightSwipe = async () => {
    if (isAnimating || currentIndex >= posts.length) return;
    
    setIsAnimating(true);
    setAnimationDirection('right');
    
    const post = posts[currentIndex];
    const swipeTime = new Date().toISOString();
  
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
  
    // Move to next post after animation
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setIsAnimating(false);
      setAnimationDirection('');
    }, 500);
  };

  const handleLeftSwipe = async () => {
    if (isAnimating || currentIndex >= posts.length) return;
    
    setIsAnimating(true);
    setAnimationDirection('left');
    
    const post = posts[currentIndex];
    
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
    
    // Move to next post after animation
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
      setIsAnimating(false);
      setAnimationDirection('');
    }, 500);
  };

  const currentPost = posts[currentIndex] || null;
  const nextPost = posts[currentIndex + 1] || null;

  return (
    <div className="flex flex-col h-full min-h-screen bg-black">
      <div className="flex-1 flex items-center justify-center p-4 w-full overflow-hidden">
        <div className="flex items-center justify-center space-x-8 w-full max-w-4xl">
          <button
            onClick={handleLeftSwipe}
            className="w-16 h-16 bg-gray-800 hover:bg-red-600 text-red-500 hover:text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg disabled:opacity-50 flex-shrink-0"
            disabled={isAnimating}
          >
            ✕
          </button>

          <div className="w-full max-w-lg relative overflow-hidden h-[600px]">
            {currentPost ? (
              <div className="relative w-full h-full">
                {/* Current Card */}
                <div 
                  className={`absolute inset-0 transition-all duration-500 ease-out ${
                    isAnimating && animationDirection === 'right' 
                      ? 'transform translate-x-[120%] rotate-12 opacity-0' 
                      : isAnimating && animationDirection === 'left'
                      ? 'transform translate-x-[-120%] -rotate-12 opacity-0'
                      : 'transform translate-x-0 rotate-0 opacity-100'
                  }`}
                  style={{ zIndex: 2 }}
                >
                  <Post
                    post={currentPost}
                    onRightSwipe={handleRightSwipe}
                    onLeftSwipe={handleLeftSwipe}
                  />
                </div>
                
                {/* Next Card (behind current) */}
                {nextPost && (
                  <div 
                    className={`absolute inset-0 transition-all duration-500 ease-out ${
                      isAnimating 
                        ? 'transform scale-100 opacity-100' 
                        : 'transform scale-95 opacity-80'
                    }`}
                    style={{ zIndex: 1 }}
                  >
                    <Post
                      post={nextPost}
                      onRightSwipe={() => {}}
                      onLeftSwipe={() => {}}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-400 text-xl py-20">No more posts to show.</div>
            )}
          </div>

          <button
            onClick={handleRightSwipe}
            className="w-16 h-16 bg-gray-800 hover:bg-green-600 text-green-500 hover:text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg disabled:opacity-50 flex-shrink-0"
            disabled={isAnimating}
          >
            ♥
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feed;