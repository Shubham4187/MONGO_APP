import mongoose from "mongoose";
import Chat from "./models/chat.js";

main()
  .then(() => {
    console.log("Connection Successfull");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = ([
  {
    from: "Shubham",
    to: "Shruti",
    msg: "Hey! Can we meet today?",
    created_at: new Date(),
  },
  {
    from: "Shruti",
    to: "Shubham",
    msg: "Yes! What time works for you?",
    created_at: new Date(),
  },
  {
    from: "Aman",
    to: "Riya",
    msg: "Did you finish the project?",
    created_at: new Date(),
  },
  {
    from: "Riya",
    to: "Aman",
    msg: "Almost done, will send tonight.",
    created_at: new Date(),
  },
  {
    from: "Neha",
    to: "Ankit",
    msg: "Happy Birthday!! 🥳",
    created_at: new Date(),
  },
  {
    from: "Ankit",
    to: "Neha",
    msg: "Thanks a lot 😄",
    created_at: new Date(),
  },
  {
    from: "Rahul",
    to: "Megha",
    msg: "Are you coming to class tomorrow?",
    created_at: new Date(),
  },
  {
    from: "Megha",
    to: "Rahul",
    msg: "Yes, see you there!",
    created_at: new Date(),
  },
]);

Chat.insertMany(allChats)

