import React, { useState } from "react";
import Feed from "../Components/Feed/Feed";
import { useAppContext } from "../AppContext";
import { useAuth } from "../AuthContext";
import { sendMessage } from "../Components/Chat/api";

const Home = () => {
  const { addRightSwipedPost } = useAppContext();
  const { user } = useAuth();
  const [popup, setPopup] = useState(null);

  // Handler for right swipe: send message and show popup
  const handleRightSwipe = async (post) => {
    // Send default message to post author
    const recipient = post.author?.username || post.username;
    if (recipient) {
      try {
        const projectName = post.pname || post.title || "";
        const message = `I would like to contribute to your project ${projectName}`;
        await sendMessage({ sender: user.username, recipient, content: message });
        setPopup({ username: recipient, projectName });
      } catch (err) {
        console.error('Failed to send message:', err);
      }
    } else {
      console.warn("No username found for post author to send message");
    }
  };

  // Handler for left swipe (no-op, handled in Feed component)
  const handleLeftSwipe = (post) => {
    // Backend call is handled in Feed component
  };

  return (
    <div className="flex h-screen bg-black text-white">
      {/* Popup for right swipe */}
      {popup && (
        <div className="fixed top-8 left-1/2 transform -translate-x-1/2 bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg z-50 flex items-center justify-between min-w-[300px]">
          <span>
            Right swiped: {popup.username}
            {popup.projectName && ` | Project: ${popup.projectName}`}
          </span>
          <button
            className="ml-4 text-white hover:text-gray-300 text-xl font-bold bg-transparent border-none cursor-pointer"
            onClick={() => setPopup(null)}
            aria-label="Close notification"
            style={{ background: 'none', border: 'none', padding: 0 }}
          >
            &#10005;
          </button>
        </div>
      )}
      {/* Feed takes all available space */}
      <div className="flex-1 overflow-y-auto">
        <Feed onRightSwipe={handleRightSwipe} onLeftSwipe={handleLeftSwipe} />
      </div>
    </div>
  );
};

export default Home;
