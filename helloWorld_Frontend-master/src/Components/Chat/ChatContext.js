// src/Components/Chat/ChatContext.js
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import * as chatApi from "./api";
import { useAuth } from "../../AuthContext";

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(() => {
    const savedUser = localStorage.getItem('lastSelectedChatUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const { user: loggedInUser } = useAuth();

  // Function to fetch messages between logged in user and selected user
  const fetchMessages = useCallback(() => {
    if (selectedUser && loggedInUser) {
      const currentUsername = loggedInUser.username || loggedInUser.name;
      const selectedUsername = selectedUser.username || selectedUser.name;
      setLoading(true);
      chatApi.getMessagesBetweenUsers(currentUsername, selectedUsername)
        .then(messages => {
          setMessages(messages);
          // If messages exist, ensure the user is in selectedUsers
          if (messages.length > 0) {
            setSelectedUsers(prev => {
              const exists = prev.some(u => 
                (u.username || u.name) === (selectedUser.username || selectedUser.name)
              );
              return exists ? prev : [...prev, selectedUser];
            });
          }
        })
        .catch(setError)
        .finally(() => setLoading(false));

      // Add selectedUser to selectedUsers list if they have messages
      setSelectedUsers((prevSelected) => {
        const exists = prevSelected.find(u => u.id === selectedUser.id);
        if (exists) return prevSelected;
        return [...prevSelected, selectedUser];
      });
    } else {
      setMessages([]);
    }
  }, [selectedUser, loggedInUser]);

  // Save selected user to localStorage whenever it changes
  useEffect(() => {
    if (selectedUser) {
      localStorage.setItem('lastSelectedChatUser', JSON.stringify(selectedUser));
    } else {
      localStorage.removeItem('lastSelectedChatUser');
    }
  }, [selectedUser]);

  // Fetch all users and their chat history
  useEffect(() => {
    if (!loggedInUser) return;
    
    // Get all users first
    chatApi.getAllUsers()
      .then(async users => {
        // Exclude logged in user from the list
        const filteredUsers = users.filter(u => {
          const username = u.username || u.name;
          const loggedInUsername = loggedInUser?.username || loggedInUser?.name;
          return username !== loggedInUsername;
        });
        setAllUsers(filteredUsers);

        // Get chat history for each user
        const currentUsername = loggedInUser.username || loggedInUser.name;
        const usersWithMessages = [];
        
        for (const user of filteredUsers) {
          try {
            const userMessages = await chatApi.getMessagesBetweenUsers(
              currentUsername, 
              user.username || user.name
            );
            if (userMessages && userMessages.length > 0) {
              usersWithMessages.push(user);
            }
          } catch (err) {
            console.error(`Error fetching messages for user ${user.username}:`, err);
          }
        }
        
        setSelectedUsers(usersWithMessages);
      })
      .catch(setError);
  }, [loggedInUser]);

  // Fetch messages when selectedUser or loggedInUser changes
  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  // Send a new message
  const sendMessage = useCallback(async (msg) => {
    setLoading(true);
    // Optimistically add the message for instant feedback
    const tempId = Date.now();
    const optimisticMsg = { ...msg, id: tempId };
    setMessages((prev) => [...prev, optimisticMsg]);
    try {
      // Add recipient from selectedUser to message before sending
      const msgWithRecipient = { ...msg, recipient: selectedUser?.username || selectedUser?.name };
      const newMsg = await chatApi.sendMessage(msgWithRecipient);
      // Refresh messages to ensure all are up to date
      fetchMessages();
    } catch (err) {
      setError(err);
      // Remove optimistic message on error
      setMessages((prev) => prev.filter(m => m.id !== tempId));
    }
    setLoading(false);
  }, [selectedUser, fetchMessages]);

  // Update a message
  const updateMessage = useCallback(async (id, updatedMsg) => {
    setLoading(true);
    try {
      const updated = await chatApi.updateMessage(id, updatedMsg);
      setMessages((prev) => prev.map((m) => (m.id === id ? updated : m)));
    } catch (err) {
      setError(err);
    }
    setLoading(false);
  }, []);

  // Delete a message
  const deleteMessage = useCallback(async (id) => {
    setLoading(true);
    try {
      await chatApi.deleteMessage(id);
      fetchMessages();
    } catch (err) {
      setError(err);
    }
    setLoading(false);
  }, [fetchMessages]);

  // Search messages
  const searchMessages = useCallback(async (keyword) => {
    setLoading(true);
    try {
      const results = await chatApi.searchMessages(keyword);
      setMessages(results);
    } catch (err) {
      setError(err);
    }
    setLoading(false);
  }, []);

  // Optionally add more API wrappers (get by sender, recent, after, etc.)

  // Remove user from inbox list
  const removeUserFromInbox = useCallback((userToRemove) => {
    setSelectedUsers(prev => prev.filter(u => u.username !== userToRemove.username));
    if (selectedUser && selectedUser.username === userToRemove.username) {
      setSelectedUser(null);
    }
  }, [selectedUser]);

  return (
    <ChatContext.Provider value={{ 
      messages, 
      loading, 
      error, 
      setError, 
      sendMessage, 
      updateMessage, 
      deleteMessage, 
      searchMessages, 
      selectedUser, 
      setSelectedUser, 
      allUsers, 
      selectedUsers,
      removeUserFromInbox 
    }}>
      {children}
    </ChatContext.Provider>
  );
};
