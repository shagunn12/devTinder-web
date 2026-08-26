import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { Send } from "lucide-react";
import { createSocketConnection } from "../utils/socket";
import { BASE_URL } from "../utils/constants";

const Chat = () => {
  const { targetUserId } = useParams();

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [targetUser, setTargetUser] = useState(null);

  const user = useSelector((store) => store.user);
  const userId = user?._id;

  const socketRef = useRef(null);
  const navigate = useNavigate();

  // Fetch target user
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

  // Fetch old messages
  const fetchChatMessages = async () => {
    try {
      const res = await axios.get(BASE_URL + "/chat/" + targetUserId, {
        withCredentials: true,
      });

      const chatMessages = res.data.messages.map((msg) => ({
        senderId: msg.senderId?._id,
        firstName: msg.senderId?.firstName,
        lastName: msg.senderId?.lastName,
        message: msg.message,
      }));

      setMessages(chatMessages);
    } catch (err) {
      console.log("Chat fetch error:", err);
    }
  };

  // Load chat data
  useEffect(() => {
    if (!targetUserId) return;

    fetchTargetUser();
    fetchChatMessages();
  }, [targetUserId]);

  // Socket connection
  useEffect(() => {
    if (!userId || !targetUserId) return;

    const socket = createSocketConnection();
    socketRef.current = socket;

    const handleMessageReceived = ({
      senderId,
      firstName,
      lastName,
      message,
    }) => {
      setMessages((previousMessages) => [
        ...previousMessages,
        {
          senderId,
          firstName,
          lastName,
          message,
        },
      ]);
    };

    const joinChat = () => {
      socket.emit("joinChat", {
        firstName: user.firstName,
        userId,
        targetUserId,
      });
    };

    socket.on("messageReceived", handleMessageReceived);

    // Join room after socket connection
    if (socket.connected) {
      joinChat();
    } else {
      socket.on("connect", joinChat);
    }

    return () => {
      socket.off("messageReceived", handleMessageReceived);
      socket.off("connect", joinChat);

      socket.disconnect();
      socketRef.current = null;
    };
  }, [userId, targetUserId]);

  // Send message
  const sendMessage = () => {
    const message = newMessage.trim();

    if (!message) return;

    socketRef.current?.emit("sendMessage", {
      firstName: user.firstName,
      lastName: user.lastName,
      userId,
      targetUserId,
      message,
    });

    setNewMessage("");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-gray-900 rounded-xl text-white overflow-hidden shadow-xl">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-700">
        {targetUser?.photoUrl && (
          <div className="avatar">
            <div className="w-11 h-11 rounded-full">
              <img
                src={targetUser.photoUrl}
                alt={targetUser.firstName}
                className="w-full h-full object-cover"
              />
            </div>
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
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-gray-700">
                  <img
                    src={isMyMessage ? user?.photoUrl : targetUser?.photoUrl}
                    alt="User"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Message bubble */}
                <div
                  className={`px-3 py-1.5 max-w-xs text-sm leading-relaxed break-words ${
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
