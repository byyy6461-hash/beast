import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { fetchUserPosts } from "./api/posts";
import { useAuth } from "./AuthContext";

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const { user } = useAuth();
  const [userPosts, setUserPosts] = useState([]);

  const fetchUserPostsCallback = useCallback(async (userId) => {
    try {
      const posts = await fetchUserPosts(userId);
      setUserPosts(posts);
    } catch (error) {
      console.error("Failed to fetch user posts:", error);
    }
  }, []);

  // Add right swiped posts state, persisted in localStorage
  const [rightSwipedPosts, setRightSwipedPosts] = useState(() => {
    const saved = localStorage.getItem("rightSwipedPosts");
    return saved ? JSON.parse(saved) : [];
  });

  // Add left swiped posts state
  const [leftSwipedPosts, setLeftSwipedPosts] = useState([]);

  // Function to add a right swiped post and persist
  const addRightSwipedPost = (post) => {
    const postWithTime = { ...post, swipedAt: new Date().toISOString(), type: 'right' };
    setRightSwipedPosts((prev) => {
      // Remove any previous card with the same post title
      const filtered = prev.filter(
        p => (p.pname || p.title || "") !== (post.pname || post.title || "")
      );
      const updated = [...filtered, postWithTime];
      localStorage.setItem("rightSwipedPosts", JSON.stringify(updated));
      return updated;
    });
  };

  // Function to delete a right swiped post by index
  const deleteRightSwipedPost = (index) => {
    setRightSwipedPosts((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      localStorage.setItem("rightSwipedPosts", JSON.stringify(updated));
      return updated;
    });
  };

  // Function to add a left swiped post
  const addLeftSwipedPost = (post) => {
    const postWithTime = { ...post, swipedAt: new Date().toISOString(), type: 'left' };
    setLeftSwipedPosts((prev) => [...prev, postWithTime]);
  };

  // Function to add a contribution message (stub implementation)
  const addContributionMessage = (post, currentUser) => {
    // This function is no longer needed for right swipe, so leave empty or remove
  };

  useEffect(() => {
    if (user && user.id) {
      fetchUserPostsCallback(user.id);
    }
  }, [user, fetchUserPostsCallback]);

  return (
    <AppContext.Provider value={{
      userPosts,
      fetchUserPosts: fetchUserPostsCallback,
      rightSwipedPosts,
      leftSwipedPosts,
  addRightSwipedPost,
  deleteRightSwipedPost,
      addLeftSwipedPost,
      addContributionMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};
