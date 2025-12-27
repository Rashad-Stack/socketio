# Socket.IO Tester

Simple Node.js Socket.IO client for testing real-time messaging.

## Setup

1. Install dependencies:
```bash
bun install
```

2. Edit configuration in `server.js`:
```javascript
const CONFIG = {
  token: 'your-jwt-token',
  url: 'http://localhost:3000/api/v1/message',
  chatId: 'your-chat-id'
};
```

3. Run the tester:
```bash
node server.js
# or
bun start
```

## Usage

- Edit the CONFIG object in `server.js` to match your Socket.IO server
- Run with `node server.js`
- Type messages in terminal to send
- Receive messages in real-time
- Press Ctrl+C to exit

## Features

- JWT token authentication
- Chat room joining with `joinChat` event
- Message sending with `createMessage` event
- Real-time message receiving via `newMessage` event
- Error handling for connection issues
- Clean terminal interface
