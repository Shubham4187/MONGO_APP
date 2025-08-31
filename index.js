import express from "express"
const app = express()
import mongoose from "mongoose";
import path from "path"
import Chat from "./models/chat.js";
import { fileURLToPath } from "url";
import methodOverride from "method-override"


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")
app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({extended: true}))
app.use(methodOverride("_method"))

main()
.then(()=>{console.log("Connection Successfull")})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}


let port = process.argv[2] || 8080
app.listen(port, () =>{
  console.log(`App is listening on: http://localhost:${port}/chats successfully`)
})

//index Route
app.get("/chats", async (req, res)=>{
  let chats = await Chat.find()
  //console.log(chats)
  res.render("index.ejs", {chats})
})


//New Route
app.get("/chats/new", (req, res)=>{
    res.render("new.ejs")
})

app.post("/chats", (req, res) => {
  let { from, to, msg } = req.body;
  let new_chat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date(),
  });

  new_chat
    .save()
    .then((result) => {
      console.log("Chat saved:", result);
      res.redirect("/chats");
    })
    .catch((err) => {
      console.log(err);
      res.send("Error saving chat");
    });
});



//Edit route
app.get("/chats/:id/edit", async(req, res)=>{
  let {id} = req.params
  let chat = await Chat.findById(id)
  res.render("edit.ejs", {chat})
})


// Update Route
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { from, to, msg } = req.body;

  let updatedChat = await Chat.findByIdAndUpdate
  (
    id,
    { from, to, msg },
    { runValidators: true, new: true }
  );

  console.log("Updated Chat:", updatedChat);
  res.redirect("/chats");
});


app.delete("/chats/:id", async(req, res)=>{
  let {id} = req.params
  let deletedChat = await Chat.findByIdAndDelete(id)
  console.log(deletedChat)
  res.redirect("/chats")
   
})