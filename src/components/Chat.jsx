import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { createSocketConnection } from "../utils/socket";
import { useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { Send } from "lucide-react";

const Chat = () => {
  const { targetUserId } = useParams();

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [targetUser, setTargetUser] = useState(null);

  const user = useSelector((store) => store.user);
  const userId = user?._id;

  const socketRef = useRef(null);

  // Get target user's name + photo
  const fetchTargetUser = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });

      const target = res.data.data.find(
        (connection) => connection._id === targetUserId,
      );

      setTargetUser(target);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTargetUser();
  }, [targetUserId]);

  // Socket connection
  useEffect(() => {
    if (!userId) return;

    const socket = createSocketConnection();

    socketRef.current = socket;

    socket.emit("joinChat", {
      firstName: user.firstName,
      userId,
      targetUserId,
    });

    socket.on(
      "messageReceived",
      ({ senderId, firstName, lastName, photoUrl, text }) => {
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            senderId,
            firstName,
            lastName,
            photoUrl,
            text,
          },
        ]);
      },
    );

    return () => {
      socket.off("messageReceived");
      socket.disconnect();
    };
  }, [userId, targetUserId]);

  // Send message
  const sendMessage = () => {
    if (!newMessage.trim()) return;

    socketRef.current?.emit("sendMessage", {
      firstName: user.firstName,
      lastName: user.lastName,
      photoUrl: user.photoUrl,
      userId,
      targetUserId,
      text: newMessage,
    });

    setNewMessage("");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-gray-900 rounded-xl text-white overflow-hidden shadow-xl">
      {/* HEADER */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-700">
        {targetUser?.photoUrl && (
          <div className="avatar">
            <div className="w-11 rounded-full">
              <img src={targetUser.photoUrl} alt={targetUser.firstName} />
            </div>
          </div>
        )}

        <h2 className="font-semibold text-lg">
          {targetUser?.firstName} {targetUser?.lastName}
        </h2>
      </div>

      {/* MESSAGES */}
      <div className="h-[55vh] overflow-y-auto p-5 space-y-3">
        {messages.length === 0 && (
          <div className="h-full flex items-center justify-center">
            <p className="text-gray-500">Start a conversation</p>
          </div>
        )}

        {messages.map((msg, index) => {
          const isMyMessage =
            msg.senderId === userId || msg.firstName === user?.firstName;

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
                {/* AVATAR */}
                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                  <img
                    src={isMyMessage ? user?.photoUrl : msg.photoUrl}
                    alt="User"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* MESSAGE */}
                <div
                  className={`px-3 py-1.5 max-w-xs text-sm leading-relaxed ${
                    isMyMessage
                      ? "bg-blue-500 text-white rounded-2xl rounded-br-md"
                      : "bg-slate-700 text-gray-100 rounded-2xl rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* INPUT */}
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
