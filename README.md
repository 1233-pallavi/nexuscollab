# ⚡ NexusCollab – Real-time Collaboration Platform

A full-stack, role-based real-time collaboration platform built with React, Node.js, Socket.IO, and native WebRTC APIs.

---

## 🏗 Architecture

```
collab-platform/
├── backend/                   # Node.js + Express + Socket.IO
│   ├── controllers/           # Auth, Room, User, Admin controllers
│   ├── routes/                # REST API routes
│   ├── middleware/            # JWT auth, role-based authorization
│   ├── sockets/               # Socket.IO event handlers (chat, WebRTC signaling)
│   ├── models/                # MongoDB schemas (User, Room, ActivityLog)
│   ├── config/                # Database connection
│   └── server.js              # Entry point
│
└── frontend/                  # React 18 + Zustand
    └── src/
        ├── components/
        │   ├── auth/           # ProtectedRoute
        │   ├── chat/           # ChatPanel
        │   ├── video/          # VideoGrid (WebRTC)
        │   └── room/           # ParticipantsList
        ├── pages/              # Login, Register, Dashboard, Room, Admin
        ├── hooks/              # useWebRTC, useSocket
        ├── store/              # Zustand stores (auth, room)
        └── services/           # Axios API client, Socket.IO client
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your values (MONGODB_URI, JWT_SECRET)
npm install
npm run dev
```

Backend runs on **http://localhost:5000**

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on **http://localhost:3000**

---

## ⚙️ Environment Variables (backend/.env)

| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/collab_platform` |
| `JWT_SECRET` | JWT signing secret (change this!) | — |
| `JWT_EXPIRES_IN` | Token expiry | `7d` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:3000` |
| `NODE_ENV` | Environment | `development` |

---

## 👥 Roles & Permissions

| Feature | User | Moderator | Admin |
|---|:---:|:---:|:---:|
| Join rooms | ✅ | ✅ | ✅ |
| Chat | ✅ | ✅ | ✅ |
| Video call | ✅ | ✅ | ✅ |
| Screen share | ✅ | ✅ | ✅ |
| Create rooms | ❌ | ✅ | ✅ |
| Delete rooms | ❌ | ✅ | ✅ |
| Mute users | ❌ | ✅ | ✅ |
| Kick users | ❌ | ✅ | ✅ |
| Lock rooms | ❌ | ✅ | ✅ |
| Admin dashboard | ❌ | ✅ | ✅ |
| User management | ❌ | ❌ | ✅ |
| Change user roles | ❌ | ❌ | ✅ |

---

## 🔌 REST API

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Authenticated |
| POST | `/api/auth/logout` | Authenticated |

### Rooms
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/rooms` | Authenticated |
| GET | `/api/rooms/:id` | Authenticated |
| POST | `/api/rooms` | Admin/Moderator |
| PATCH | `/api/rooms/:id` | Admin/Moderator |
| DELETE | `/api/rooms/:id` | Admin/Moderator |

### Users
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/users` | Admin/Moderator |
| PATCH | `/api/users/profile` | Authenticated |
| PATCH | `/api/users/:id/role` | Admin |
| DELETE | `/api/users/:id` | Admin |

### Admin
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/admin/dashboard` | Admin |

---

## 📡 Socket.IO Events

### Client → Server
| Event | Payload | Description |
|---|---|---|
| `join-room` | `{ roomId }` | Join a room |
| `leave-room` | `{ roomId }` | Leave a room |
| `message` | `{ roomId, content }` | Send chat message |
| `typing` | `{ roomId, isTyping }` | Typing indicator |
| `call-start` | `{ roomId }` | Initiate a call |
| `call-join` | `{ roomId }` | Join an active call |
| `call-leave` | `{ roomId }` | Leave a call |
| `offer` | `{ targetSocketId, offer, roomId }` | WebRTC SDP offer |
| `answer` | `{ targetSocketId, answer }` | WebRTC SDP answer |
| `ice-candidate` | `{ targetSocketId, candidate }` | ICE candidate |
| `screen-share-start` | `{ roomId }` | Start screen sharing |
| `screen-share-stop` | `{ roomId }` | Stop screen sharing |
| `mute-user` | `{ targetUserId, roomId }` | Mute a user (mod+) |
| `kick-user` | `{ targetUserId, roomId }` | Kick a user (mod+) |
| `toggle-room-lock` | `{ roomId, isLocked }` | Lock/unlock room (mod+) |

### Server → Client
| Event | Description |
|---|---|
| `message` | New chat message |
| `system-message` | System notification |
| `message-history` | Recent messages on join |
| `room-participants` | Updated participant list |
| `user-joined` | User joined room |
| `user-left` | User left room |
| `user-status` | Online/offline status change |
| `call-started` | Someone started a call |
| `peer-joined-call` | New peer in call (initiate offer) |
| `peer-left-call` | Peer left call |
| `you-are-muted` | You were muted |
| `you-are-kicked` | You were removed |
| `room-locked` | Room lock state changed |
| `screen-share-started` | Someone started sharing |
| `screen-share-stopped` | Screen sharing ended |

---

## 🔒 Security

- **Helmet.js** — HTTP security headers
- **Rate limiting** — 100 req/15min globally, 10 req/15min for auth endpoints
- **CORS** — Configured to only allow the frontend origin
- **JWT** — All protected routes and socket connections require valid tokens
- **bcrypt** — Password hashing with 12 rounds
- **Input sanitization** — HTML stripped from chat messages
- **Role middleware** — All sensitive endpoints check user roles

---

## 🎥 WebRTC Flow

```
User A joins call → emits 'call-join'
  ↓
Server broadcasts 'peer-joined-call' to room
  ↓
User B receives → creates peer connection → sends 'offer'
  ↓
User A receives offer → sends 'answer'
  ↓
Both exchange ICE candidates via 'ice-candidate'
  ↓
P2P connection established ✅
```

STUN server: `stun:stun.l.google.com:19302` (free Google STUN)

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Zustand |
| Styling | CSS Modules |
| Backend | Node.js, Express.js |
| Real-time | Socket.IO 4 |
| Video | Native WebRTC APIs |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Security | Helmet, express-rate-limit |
