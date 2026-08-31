import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { Send } from "lucide-react";

import { createSocketConnection } from "../utils/socket";
import { BASE_URL } from "../utils/constants";

const Chat = () => {
  const { targetUserId } = useParams();
  const navigate = useNavigate();

  const user = useSelector((store) => store.user);
  const userId = user?._id;

  // State
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [targetUser, setTargetUser] = useState(null);
  const [isOnline, setIsOnline] = useState(false);

  // Socket reference
  const socketRef = useRef(null);

  // ---------------- FETCH TARGET USER ----------------

  const fetchTargetUser = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });

      const target = res.data.data.find(
        (connection) => connection._id === targetUserId,
      );

      if (!target) {
        navigate("/connections");
        return;
      }

      setTargetUser(target);
    } catch (err) {
      console.log(err);
      navigate("/connections");
    }
  };

  // ---------------- FETCH OLD MESSAGES ----------------

  const fetchChatMessages = async () => {
    try {
      const res = await axios.get(BASE_URL + "/chat/" + targetUserId, {
        withCredentials: true,
      });

      const chatMessages = res.data.messages.map((msg) => ({
        senderId: msg.senderId?._id,
        message: msg.message,
      }));

      setMessages(chatMessages);
    } catch (err) {
      console.log("Chat fetch error:", err);
    }
  };

  // ---------------- LOAD CHAT DATA ----------------

  useEffect(() => {
    if (!targetUserId) return;

    fetchTargetUser();
    fetchChatMessages();
  }, [targetUserId]);

  // ---------------- SOCKET ----------------

  useEffect(() => {
    if (!userId || !targetUserId) return;

    const socket = createSocketConnection();
    socketRef.current = socket;

    // Receive message
    const handleMessageReceived = ({ senderId, message }) => {
      setMessages((prev) => [
        ...prev,
        {
          senderId,
          message,
        },
      ]);
    };

    // Receive online status
    const handleUserStatus = ({ userId, isOnline }) => {
      if (userId === targetUserId) {
        setIsOnline(isOnline);
      }
    };

    // Receive offline status
    const handleLeaveChat = ({ userId, isOnline }) => {
      if (userId === targetUserId) {
        setIsOnline(isOnline);
      }
    };

    // Join chat
    const joinChat = () => {
      socket.emit("joinChat", {
        targetUserId,
      });

      socket.emit("getUserStatus", {
        targetUserId,
      });
    };

    // Listeners
    socket.on("messageReceived", handleMessageReceived);
    socket.on("userStatus", handleUserStatus);
    socket.on("leaveChat", handleLeaveChat);

    // Join after connection
    if (socket.connected) {
      joinChat();
    } else {
      socket.on("connect", joinChat);
    }

    // Cleanup
    return () => {
      socket.off("messageReceived", handleMessageReceived);
      socket.off("userStatus", handleUserStatus);
      socket.off("leaveChat", handleLeaveChat);
      socket.off("connect", joinChat);

      socket.disconnect();
      socketRef.current = null;
    };
  }, [userId, targetUserId]);

  // ---------------- SEND MESSAGE ----------------

  const sendMessage = () => {
    const message = newMessage.trim();

    if (!message) return;

    socketRef.current?.emit("sendMessage", {
      targetUserId,
      message,
    });

    setNewMessage("");
  };

  // ---------------- UI ----------------

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-gray-900 rounded-xl text-white overflow-hidden shadow-xl">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-700">
        {targetUser?.photoUrl && (
          <div className="avatar relative">
            <div className="w-11 h-11 rounded-full">
              <img
                src={targetUser.photoUrl}
                alt={targetUser.firstName}
                className="w-full h-full object-cover"
              />
            </div>

            <span
              className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-gray-900 ${
                isOnline ? "bg-green-500" : "bg-red-500"
              }`}
            />
          </div>
        )}

        <h2 className="font-semibold text-lg">
          {targetUser?.firstName} {targetUser?.lastName}
        </h2>
      </div>

      {/* Messages */}
      <div className="h-[55vh] overflow-y-auto p-5 space-y-3">
        {messages.length === 0 && (
          <div className="h-full flex items-center justify-center">
            <p className="text-gray-500">Start a conversation</p>
          </div>
        )}

        {messages.map((msg, index) => {
          const isMyMessage = msg.senderId === userId;

          return (
            <div
              key={index}
              className={`flex w-full ${
                isMyMessage ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex items-end gap-2 ${
                  isMyMessage ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-gray-700">
                  <img
                    src={isMyMessage ? user?.photoUrl : targetUser?.photoUrl}
                    alt="User"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`px-3 py-1.5 max-w-xs text-sm leading-relaxed wrap-break-word ${
                    isMyMessage
                      ? "bg-blue-500 text-white rounded-2xl rounded-br-md"
                      : "bg-slate-700 text-gray-100 rounded-2xl rounded-bl-md"
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 p-4 border-t border-gray-700 bg-gray-900">
        <input
          type="text"
          value={newMessage}
          placeholder={`Message ${targetUser?.firstName || ""}`}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          className="input input-bordered flex-1 bg-gray-800 text-white border-gray-700 focus:border-blue-500"
        />

        <button onClick={sendMessage} className="btn btn-primary btn-circle">
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default Chat;
