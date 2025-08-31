export const Message = {
  name: "Message",
  type: "object",
  properties: {
    room_id: { type: "string", description: "ID of the room this message belongs to" },
    sender_name: { type: "string", description: "Display name of the sender" },
    content: { type: "string", description: "Text content of the message" },
    message_type: { type: "string", enum: ["text","image","video","voice","file"], default: "text", description: "Type of message" },
    file_url: { type: "string", description: "URL for media files" }
  },
  required: ["room_id", "sender_name", "content"]
};


