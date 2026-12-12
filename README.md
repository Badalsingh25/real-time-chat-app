<p align="center">
  <img src="docs/screenshots/favicon.svg" alt="Real-Time Chat App logo" width="96" height="96">
</p>

<h1 align="center">Real-Time Chat App</h1>

<p align="center">
  A room-based chat application. Spring Boot pushes messages to everyone in a room over <b>WebSocket (STOMP)</b>, saves them in <b>MySQL</b>, and a <b>React</b> frontend shows them live.
</p>

<p align="center">
  <img alt="Java 17" src="https://img.shields.io/badge/Java-17-orange">
  <img alt="Spring Boot 4.2" src="https://img.shields.io/badge/Spring%20Boot-4.2-6DB33F">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB">
  <img alt="MySQL 8" src="https://img.shields.io/badge/MySQL-8-4479A1">
  <img alt="MIT license" src="https://img.shields.io/badge/License-MIT-blue">
</p>

![Two users chatting in the same room](docs/screenshots/live-chat.png)

*Two users chatting in the same room, each in their own browser window.*

## Features

- Create a room or join an existing one with a room id
- Messages appear instantly for everyone in the room
- Message history saved in MySQL and loaded when you open a room
- Connection status with automatic reconnect, and missed messages fetched again
- Validation errors and "room not found" errors shown as messages in the UI
- Responsive design: two panes on desktop, one screen at a time on phones

## Screenshots

**1. Pick a name**

<p align="center">
  <img src="docs/screenshots/profile-creation.png" alt="Welcome screen asking for a name" width="420">
</p>

**2. Join an existing room or create a new one**

![Room list and the join or create dialog](docs/screenshots/room-join.png)

**3. Chat live**: shown at the top of this page.

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Java 17, Spring Boot 4.2, Spring WebSocket (STOMP), Spring Data JPA, Bean Validation |
| Database | MySQL 8 |
| Frontend | React 19, Vite, `@stomp/stompjs`, plain CSS |

## Working Structure

```
 React app                                Spring Boot                       MySQL
 ---------                                -----------                       -----
 POST /api/v1/rooms            ───────►   RoomController → RoomService ───►  rooms
 GET  /api/v1/rooms/{id}/messages ─────►  RoomController → MessageService ─► messages

 connect  ws://localhost:8080/chat ───►   WebSocketConfig
 publish  /app/rooms/{id}/send    ────►   ChatController → MessageService ─► save
 receive  /topic/rooms/{id}       ◄────   broadcast to everyone in the room
 receive  /user/queue/errors      ◄────   errors sent only to the sender
```

A sent message is not shown straight away. The server saves it, then broadcasts it to the room, so what you see is what was stored.

## Backend design

The backend follows a layered structure:

```
controller → service (interface + impl) → repository → entity
        ↘ dto (request / response) + mapper
exception (global handler)     config (WebSocket)
```

## REST API

All responses use the same wrapper: `{ "success": true, "message": "...", "data": ... }`

| Method | Endpoint | Description | Errors |
|---|---|---|---|
| POST | `/api/v1/rooms` | Create a room. Body: `{ "roomId": "java-room" }` | 400 invalid id, 409 already exists |
| GET | `/api/v1/rooms/{roomId}` | Check that a room exists | 404 |
| GET | `/api/v1/rooms/{roomId}/messages?page=0&size=20` | Message history, oldest to newest within the page | 404 |

A room id is 3 to 50 characters: letters, numbers, `-` and `_`.

## WebSocket (STOMP)

| Direction | Destination | Payload |
|---|---|---|
| Connect | `ws://localhost:8080/chat` | |
| Send | `/app/rooms/{roomId}/send` | `{ "sender": "Badal", "content": "Hello" }` |
| Subscribe | `/topic/rooms/{roomId}` | the saved message |
| Subscribe | `/user/queue/errors` | `{ "success": false, "message": "..." }` |

## Run locally

**You need:** Java 17+, Maven (or the included `mvnw`), MySQL 8, Node.js 20.19+ or 22.12+.

### 1. Backend

```bash
cd chat-app-backend

# Windows (Command Prompt)
set DB_PASSWORD=your_mysql_password
# macOS / Linux
export DB_PASSWORD=your_mysql_password

mvn spring-boot:run
```

The `chat_app` database is created automatically. The API runs on `http://localhost:8080`.

| Variable | Default | Purpose |
|---|---|---|
| `DB_USERNAME` | `root` | MySQL user |
| `DB_PASSWORD` | empty | MySQL password |

### 2. Frontend

```bash
cd chat-app-frontend
npm install
npm run dev
```

Open `http://localhost:5173`. To chat between two people, open a second window in incognito mode with a different name.

If your backend runs somewhere else, create `chat-app-frontend/.env`:

```
VITE_API_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080/chat
```

## Project structure

```
chat-app-backend/
└── src/main/java/com/substring/chat/
    ├── config/        WebSocketConfig
    ├── controller/    RoomController, ChatController
    ├── service/       RoomService, MessageService, impl/
    ├── repository/    RoomRepository, MessageRepository
    ├── entity/        Room, Message
    ├── dto/           request/, response/
    ├── exception/     ResourceNotFoundException, GlobalExceptionHandler
    └── mapper/        ChatMapper

chat-app-frontend/
└── src/
    ├── api.js             REST calls
    ├── useChatSocket.js   STOMP connection and subscriptions
    ├── components/        NameScreen, RoomList, ChatRoom, RoomDialog, Avatar
    ├── App.jsx            app state and wiring
    └── index.css          styles
```

## Known limitations

- There is no login. A user is just a name, so two people with the same name look like one person.
- The list of joined rooms is stored in the browser, because the backend has no "my rooms" API.
- The in-memory broker works for a single server instance only.

## Author

**Badal Singh**: [GitHub](https://github.com/Badalsingh25)

## License

MIT, see [LICENSE](LICENSE).