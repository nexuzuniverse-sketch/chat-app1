import React, { useState } from "react";
import Layout from "./Layout";
import { Room } from "./entities/Room";
import { Message } from "./entities/Message";

export default function App() {
  const [rooms, setRooms] = useState([]);
  const [messages, setMessages] = useState([]);

  const addRoom = (name) => {
    const newRoom = { ...Room.properties, name };
    setRooms([...rooms, newRoom]);
  };

  const addMessage = (room_id, sender_name, content) => {
    const newMessage = { ...Message.properties, room_id, sender_name, content };
    setMessages([...messages, newMessage]);
  };

  return (
    <Layout>
      <div className="p-6 space-y-4">
        <h1 className="text-3xl font-bold">My Chat App</h1>

        <button className="px-4 py-2 bg-red-600 rounded" onClick={() => addRoom(`Room ${rooms.length + 1}`)}>
          Add Room
        </button>

        <div>
          <h2 className="text-xl font-semibold">Rooms:</h2>
          <ul className="space-y-1">
            {rooms.map((room, idx) => (
              <li key={idx} className="border p-2 rounded">{room.name}</li>
            ))}
          </ul>
        </div>

        {rooms.length > 0 && (
          <div>
            <button
              className="px-4 py-2 bg-red-600 rounded"
              onClick={() => addMessage(rooms[0].name, "Admin", `Message ${messages.length + 1}`)}
            >
              Add Message to {rooms[0].name}
            </button>

            <h2 className="text-xl font-semibold mt-4">Messages:</h2>
            <ul className="space-y-1">
              {messages.filter((m) => m.room_id === rooms[0].name).map((msg, idx) => (
                <li key={idx} className="border p-2 rounded">
                  <strong>{msg.sender_name}:</strong> {msg.content}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Layout>
  );
}

