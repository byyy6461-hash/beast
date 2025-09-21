import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import InboxList from "../Components/Chat/InboxList";
import ChatWindow from "../Components/Chat/ChatWindow";
import { ChatProvider, useChat } from "../Components/Chat/ChatContext";

const ChatContent = () => {
  const [searchParams] = useSearchParams();
  const { setSelectedUser, allUsers } = useChat();
  const [userParamProcessed, setUserParamProcessed] = React.useState(false);

  useEffect(() => {
    const userParam = searchParams.get("user");
    if (userParam && allUsers.length > 0 && !userParamProcessed) {
      const user = allUsers.find(u => u.username === userParam || u.name === userParam);
      if (user) {
        setSelectedUser(user);
        setUserParamProcessed(true);
      } else {
        console.warn("User not found in allUsers:", userParam);
      }
    }
  }, [searchParams, allUsers, setSelectedUser, userParamProcessed]);

  return (
    <div className="flex h-screen bg-black text-white">
      <InboxList />
      <div className="flex-1 h-full">
        <ChatWindow />
      </div>
    </div>
  );
};

const Chat = () => {
  return (
    <ChatProvider>
      <ChatContent />
    </ChatProvider>
  );
};

export default Chat;
