# Socket.IO Chat Client

Terminal-based Socket.IO chat client with login authentication and real-time messaging.

## Setup

1. Install dependencies:
```bash
bun install
```

2. Edit server URLs in `server.js` if needed:
```javascript
const CONFIG = {
  loginUrl: "http://localhost:3000/api/v1/auth/login",
  otpUrl: "http://localhost:3000/api/v1/auth/verify-otp",
  socketUrl: "http://localhost:3000/api/v1/message",
  tokenFile: path.join(__dirname, ".token"),
};
```

3. Run the client:
```bash
node server.js
# or
bun start
```

## Usage

1. **First run**: Enter email and password, then verify OTP to get JWT token
2. **Subsequent runs**: Token is saved, login is automatic
3. **Enter chat ID**: Specify which chat room to join
4. **Chat**: Type messages and see real-time responses
5. **Exit**: Press Ctrl+C to leave chat

## Features

- **Login flow**: Authenticate with email/password
- **Token storage**: Automatic token persistence in `.token` file
- **Chat room joining**: Enter any chat ID to join
- **Real-time messaging**: Send and receive messages instantly
- **User notifications**: See when users join/leave
- **Error handling**: Token expiration and connection issues
- **Clean terminal interface**: Formatted chat display
