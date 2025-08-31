export const Room = {
  name: "Room",
  type: "object",
  properties: {
    name: { type: "string", description: "Name of the chat room" },
    description: { type: "string", description: "Room description" },
    is_active: { type: "boolean", default: true, description: "Whether the room is active" },
    participant_count: { type: "number", default: 0, description: "Number of active participants" },
    last_activity: { type: "string", format: "date-time", description: "Last message timestamp" }
  },
  required: ["name"]
};


