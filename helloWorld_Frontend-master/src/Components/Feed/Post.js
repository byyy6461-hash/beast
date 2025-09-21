import React, { useState } from "react";


const Post = ({ post, onRightSwipe, onLeftSwipe }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-lg p-6 w-full flex flex-col items-center justify-center">
      {/* Image placeholder */}
      <div className="w-full h-64 bg-gray-800 rounded-lg mb-4 flex items-center justify-center text-gray-500">
        {post.pimage ? (
          <img
            src={post.pimage.startsWith('http') ? post.pimage : `http://localhost:8060${post.pimage}`}
            alt={post.pname}
            className="w-full h-full object-cover rounded-lg"
            onError={e => { e.target.style.display = 'none'; }}
          />
        ) : (
          <span>Image Placeholder</span>
        )}
      </div>

      {/* Title + Description */}
      <h2 className="text-xl font-semibold mb-2 text-white text-center">{post.pname}</h2>
      <p className="text-gray-400 mb-4 text-center">{post.pdescription}</p>

      {/* User info centered */}
      <div className="flex flex-col items-center mb-4 w-full">
        <p className="text-sm text-gray-500 text-center">{post.author?.username || "User"}</p>
      </div>

      {/* Navigation buttons centered */}
      <div className="flex justify-center w-full max-w-[90%] mx-auto px-4 mt-6 space-x-8">
        <button
          onClick={onLeftSwipe}
          className="px-6 py-2 bg-gray-900 text-red-500 rounded-lg text-xl font-bold hover:bg-gray-800 transition-colors"
        >
          {'<'}
        </button>
        <button
          onClick={onRightSwipe}
          className="px-6 py-2 bg-gray-900 text-green-500 rounded-lg text-xl font-bold hover:bg-gray-800 transition-colors"
        >
          {'>'}
        </button>
      </div>
    </div>
  );
};

export default Post;
