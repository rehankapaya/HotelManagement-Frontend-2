import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const ChatPage = () => {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [users, setUsers] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [participants, setParticipants] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!currentUser) return;

    axios.get("http://localhost:3000/api/user").then((res) => {
      setUsers(res.data.data.filter((u) => u._id !== currentUser._id));
    });
  }, [currentUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const openChat = async (userId) => {
    try {
      const res = await axios.post("http://localhost:3000/api/chat", {
        userId: currentUser._id,
        participantId: userId,
      });
      setSelectedChat(res.data.chat);
      setMessages(res.data.chat.messages);
      setParticipants(res.data.chat.participants);
    } catch (error) {
      console.error("Error opening chat:", error);
    }
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const res = await axios.post("http://localhost:3000/api/chat/message", {
        chatId: selectedChat._id,
        senderId: currentUser._id,
        content: message,
      });

      // ✅ Fix: update both messages and participants
      setMessages(res.data.chat.messages);
      setParticipants(res.data.chat.participants);
      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  if (!currentUser) {
    return (
      <div className="h-[70vh] flex items-center justify-center bg-gray-900 text-[#d5a351]">
        <h2 className="text-2xl font-semibold">
          Please log in to access the chat.
        </h2>
      </div>
    );
  }

  return (
    <div className="flex h-[70vh] bg-gray-900 shadow-lg rounded-md overflow-hidden text-[#d5a351]">
      {/* Sidebar */}
      <aside className="w-1/3 border-r border-[#d5a351] bg-gray-800 overflow-y-auto">
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4 text-[#d5a351]">Users</h2>
          <ul>
            {users.map((user) => (
              <li
                key={user._id}
                className="flex items-center p-3 hover:bg-yellow-900 cursor-pointer border-b border-[#d5a351]"
                onClick={() => openChat(user._id)}
              >
                <div className="w-10 h-10 rounded-full bg-[#d5a351] text-gray-900 flex items-center justify-center mr-3 text-lg font-semibold select-none">
                  {user.name.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold">{user.name}</span>
                  <span className="text-[#d5a351] text-sm">{user.role}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Chat Area */}
      <main className="flex-1 flex flex-col bg-gray-800 rounded-r-md">
        {selectedChat ? (
          <>
            {/* Chat header */}
            <header className="p-4 border-b border-[#d5a351] bg-gray-900">
              <h3 className="text-lg font-semibold text-[#d5a351]">
                Chat with{" "}
                {participants
                  .filter((p) => p._id !== currentUser._id)
                  .map((p) => p.name)
                  .join(", ") || "Unknown"}
              </h3>
            </header>

            {/* Messages */}
            <section className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.length === 0 && (
                <p className="text-[#d5a351] text-center mt-10">
                  No messages yet. Start the conversation!
                </p>
              )}
              {messages.map((msg, index) => {
                const sender = participants.find((p) => p._id === msg?.sender);
                const isCurrentUser = msg?.sender === currentUser._id;
                return (
                  <div
                    key={index}
                    className={`flex ${
                      isCurrentUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg shadow-md ${
                        isCurrentUser
                          ? "bg-[#d5a351] text-gray-900"
                          : "bg-yellow-900 text-[#d5a351]"
                      }`}
                    >
                      <p className="font-semibold text-sm mb-1">
                        {sender?.name || "Unknown"}
                      </p>
                      <p>{msg.content}</p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </section>

            {/* Input */}
            <footer className="p-4 border-t border-[#d5a351] bg-gray-900 flex items-center space-x-3">
              <input
                type="text"
                className="flex-grow border border-[#d5a351] rounded-md px-3 py-2 bg-gray-700 text-[#d5a351] focus:outline-none focus:ring-2 focus:ring-[#d5a351]"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
              />
              <button
                onClick={sendMessage}
                className="bg-[#d5a351] hover:bg-[#d5a351] text-gray-900 font-semibold px-5 py-2 rounded-md transition"
              >
                Send
              </button>
            </footer>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center bg-gray-900 text-[#d5a351] text-xl font-semibold">
            Select a user to start chatting
          </div>
        )}
      </main>
    </div>
  );
};

export default ChatPage;
