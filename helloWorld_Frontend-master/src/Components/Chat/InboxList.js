

import React, { useState, useRef, useEffect } from "react";
import { useChat } from "./ChatContext";
import './InboxList.css';


const InboxList = () => {
  const { allUsers, messages, selectedUser, setSelectedUser, loading, error, selectedUsers, removeUserFromInbox } = useChat();
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const inputRef = useRef(null);

  // Filter users based on search term (starting with)
  const filteredUsers = allUsers.filter(user => {
    const username = user.username || user.name || "";
    return username.toLowerCase().startsWith(searchTerm.toLowerCase());
  });

  useEffect(() => {
    if (searchTerm.length > 0) {
      setDropdownOpen(true);
    } else {
      setDropdownOpen(false);
    }
  }, [searchTerm]);

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setSearchTerm("");
    setDropdownOpen(false);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleInputFocus = () => {
    if (searchTerm.length > 0) {
      setDropdownOpen(true);
    }
  };



  // Find last message for each user (if any)
    const usersWithLastMsg = selectedUsers.map((user) => {
    const lastMsg = messages.filter((m) => m.sender === user.username).pop();
    return {
      ...user,
      lastMessage: lastMsg ? lastMsg.content : "",
      unread: 0, // You can implement unread logic as needed
    };
  });

  return (
    <div className="w-72 bg-gray-900 border-r border-gray-800 h-full flex flex-col">
      <div className="p-4 border-b border-gray-800 relative">
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          ref={inputRef}
          className="w-full px-3 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        {dropdownOpen && filteredUsers.length > 0 && (
          <div className="absolute top-full mt-1 w-full bg-gray-800 border border-gray-700 rounded shadow-lg z-10 max-h-40 overflow-y-auto">
            {filteredUsers.map(user => (
              <div
                key={user.id}
                onClick={() => handleUserSelect(user)}
                className="px-3 py-2 hover:bg-gray-700 cursor-pointer text-white"
              >
                {user.username || user.name}
              </div>
            ))}
          </div>
        )}
      </div>
      {loading && <div className="text-gray-400 p-4">Loading users...</div>}
      {error && <div className="text-red-400 p-4">{error.message || "Failed to fetch users"}</div>}
      <ul className="flex-1 overflow-y-auto">
        {usersWithLastMsg.map((user) => (
          <li
            key={user.id}
            className={`px-4 py-3 cursor-pointer flex items-center justify-between border-b border-gray-800 transition bg-opacity-80 hover:bg-gray-800 relative group ${selectedUser && selectedUser.id === user.id ? "bg-gray-800" : ""}`}
          >
            <div className="flex items-center flex-1" onClick={() => setSelectedUser(user)}>
              <div className="w-10 h-10 rounded-full bg-gray-700 mr-3 overflow-hidden flex-shrink-0">
                <img
                  src={user.profileImage || `https://ui-avatars.com/api/?name=${user.username || user.name}&background=random`}
                  alt={user.username || user.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${user.username || user.name}&background=random`;
                  }}
                />
              </div>
              <div>
                <div className="font-semibold text-white">{user.username || user.name}</div>
                <div className="text-gray-400 text-xs truncate max-w-[140px]">{user.lastMessage}</div>
              </div>
            </div>
            <button 
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 hover:text-red-500 absolute right-2 top-1/2 transform -translate-y-1/2 delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                removeUserFromInbox(user);
              }}
              title="Remove from inbox"
            >
              <i className="fa-solid fa-trash"></i>
            </button>
            {user.unread > 0 && (
              <span className="ml-2 bg-green-500 text-xs text-white rounded-full px-2 py-0.5 font-bold">
                {user.unread}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InboxList;
