import React, { useEffect, useEffectEvent, useState } from "react";
import { useParams } from "react-router-dom";
import { createSocketConnection } from "../utils/socket";
import { useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const Chat = () => {
  const { id } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const user = useSelector((store) => store.user);
  const userId = user?._id;
  console.log(messages)

  const fetchMsg = async () => {
    const res = await axios.get(BASE_URL + "/msg/" + id, {
      withCredentials: true,
    });
    console.log(res.data.data)
    setMessages(res.data.data)

  };

  useEffect(()=>{
    fetchMsg()
  },[])

  const sendMsg = () => {
    const socket = createSocketConnection();
    socket.emit("sendMsg", { userId, id, text: newMsg });
    setNewMsg("");
  };
  useEffect(() => {
    if (!userId) return;
    const socket = createSocketConnection();
    socket.emit("joinChat", { userId, id });

    socket.on("messageReceived", (text) => {
      console.log(text);
      setMessages((messages) => [...messages, text]);
    });

    return () => {
      socket.disconnect();
    };
  }, [userId, id]);
  return (
    <div>
      <h1 className="text-center border-b py-4">Tincher Chat</h1>
      <div className="m-2 max-w-xl border h-[80vh] mx-auto bg-red-900 flex flex-col">
        {/* <div className="flex-1 overflow-y-scroll p-5">{messages.text}</div> */}
        <div className="flex-1 overflow-y-scroll p-5">
          {messages.map((msg, idx) => (
            <div key={idx}>
              <p>now</p>
              <h1 className="bg-green-300 border-fuchsia-950 rounded-xl px-2 py-1 text-red-950">
                {msg.text}
              </h1>
            </div>
          ))}
        </div>
        <div className="border-t p-5 flex items-center gap-2">
          <input
            value={newMsg}
            className="flex-1 rounded-lg px-3 py-2 text-black"
            placeholder="Type a message..."
            type="text"
            onChange={(e) => setNewMsg(e.target.value)}
          />
          <button
            onClick={sendMsg}
            className="bg-yellow-300 border-white border-2 px-4 py-1 rounded-lg"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
