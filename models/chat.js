import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    from: {
      type: String,
      required: true,
    },
    to: {
      type: String,
      required: true,
    },
    msg: {
      type: String,
      maxLength: 500,
      required: true,
    },
  },

  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
);

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;
