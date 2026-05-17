/**
 * Real-Time Chat App — Node.js + Socket.IO
 * Run: npm install && node server.js
 * Open: http://localhost:3000
 */

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Track online users: socketId → { username, room }
const users = {};
// Message history per room (last 50)
const roomHistory = {};

function addToHistory(room, msg) {
  if (!roomHistory[room]) roomHistory[room] = [];
  roomHistory[room].push(msg);
  if (roomHistory[room].length > 50) roomHistory[room].shift();
}

// ── Serve frontend ─────────────────────────────────────────────────────────────
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

// ── Socket.IO Logic ────────────────────────────────────────────────────────────
io.on("connection", (socket) => {
  console.log(`🔌 Connected: ${socket.id}`);

  // User joins a room
  socket.on("join", ({ username, room }) => {
    username = username.trim().slice(0, 20) || "Anonymous";
    room = room.trim().slice(0, 20) || "General";

    users[socket.id] = { username, room };
    socket.join(room);

    // Send history
    const history = roomHistory[room] || [];
    socket.emit("history", history);

    // Notify room
    const joinMsg = { type: "system", text: `${username} joined the room`, time: Date.now() };
    addToHistory(room, joinMsg);
    io.to(room).emit("message", joinMsg);

    // Update user list for room
    broadcastUsers(room);
    console.log(`👤 ${username} joined #${room}`);
  });

  // User sends a message
  socket.on("chatMessage", (text) => {
    const user = users[socket.id];
    if (!user || !text.trim()) return;

    const msg = {
      type: "chat",
      username: user.username,
      text: text.trim().slice(0, 500),
      time: Date.now(),
    };
    addToHistory(user.room, msg);
    io.to(user.room).emit("message", msg);
  });

  // Typing indicator
  socket.on("typing", (isTyping) => {
    const user = users[socket.id];
    if (!user) return;
    socket.to(user.room).emit("typing", { username: user.username, isTyping });
  });

  // Disconnect
  socket.on("disconnect", () => {
    const user = users[socket.id];
    if (user) {
      const leaveMsg = { type: "system", text: `${user.username} left the room`, time: Date.now() };
      addToHistory(user.room, leaveMsg);
      io.to(user.room).emit("message", leaveMsg);
      delete users[socket.id];
      broadcastUsers(user.room);
    }
    console.log(`❌ Disconnected: ${socket.id}`);
  });
});

function broadcastUsers(room) {
  const roomUsers = Object.values(users)
    .filter((u) => u.room === room)
    .map((u) => u.username);
  io.to(room).emit("users", roomUsers);
}

server.listen(PORT, () => console.log(`🚀 Chat server running → http://localhost:${PORT}`));
