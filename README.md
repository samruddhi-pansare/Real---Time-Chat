# 💬 Real-Time Chat App — Node.js + Socket.IO

A fully functional multi-room real-time chat application with online user tracking, typing indicators, and message history.

## 🚀 Features

- 🔄 Real-time messaging via WebSockets (Socket.IO)
- 🏠 Multiple chat rooms (create any room by name)
- 👥 Live online users sidebar
- ⌨️ Typing indicator
- 📜 Message history (last 50 messages on join)
- 🛡️ XSS protection (HTML escaping)
- 🎨 Dark-themed responsive UI

## 🛠️ Tech Stack

- **Backend**: Node.js, Express, Socket.IO
- **Frontend**: HTML, CSS, Vanilla JS + Socket.IO client

## 📦 Setup

```bash
git clone https://github.com/YOUR_USERNAME/realtime-chat-app.git
cd realtime-chat-app
npm install
npm start
```

Open `http://localhost:3000` in two browser tabs and start chatting!

## 📁 Project Structure

```
realtime-chat-app/
├── server.js       # Node.js + Socket.IO backend
├── index.html      # Frontend (served by Express)
├── package.json
└── README.md
```

## ⚡ Socket Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `join` | Client → Server | Join a room with username |
| `chatMessage` | Client → Server | Send a message |
| `typing` | Client → Server | Typing indicator |
| `message` | Server → Client | Receive a message |
| `history` | Server → Client | Room message history |
| `users` | Server → Client | Updated user list |

## 🔮 Extend It

- Add MongoDB for persistent message storage
- Add private DM (direct messaging)
- Add emoji reactions
- Deploy to Railway or Fly.io

## 📄 License

MIT
