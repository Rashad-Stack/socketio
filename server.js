const readline = require("readline");
const { io } = require("socket.io-client");

// Configuration - Edit these values
const CONFIG = {
  token:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI3MDYwMGZhOC1iY2UwLTRkNWMtYjg1My1lZWRkZTVkZTY2YjkiLCJlbWFpbCI6bnVsbCwicGhvbmUiOiIrMTg3Nzc4MDQyMzYiLCJpYXQiOjE3NjkxMTg1OTYsImV4cCI6MTc2OTIwNDk5Nn0.yTSzKE83m9IIZlRnZrNspMI0JiD8krD0TeMAX_8wkRY",
  url: "http://localhost:3000/api/v1/message",
  chatId: "c1ed9635-efea-456f-955a-f4f1c2ccffb3",
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🚀 Socket.IO Chat Tester Starting...\n");
console.log("📋 Configuration:");
console.log(
  `   Token: ${CONFIG.token ? "***" + CONFIG.token.slice(-4) : "Not set"}`
);
console.log(`   URL: ${CONFIG.url}`);
console.log(`   Chat ID: ${CONFIG.chatId}\n`);

// Connect with chatId in query params to join on connection
const socket = io(CONFIG.url, {
  auth: { token: CONFIG.token },
  query: { chatId: CONFIG.chatId },
});

socket.on("connect", () => {
  console.log("✅ Connected to server!");
  console.log("\n💬 Chat is live! Type messages:\n");
  startChat();
});

socket.on("joinedChat", (data) => {
  console.log(`📍 Joined chat: ${data.chatId}`);
});

socket.on("newMessage", (message) => {
  try {
    console.log(`\n📨 New message: ${JSON.stringify(message)}`);
  } catch (error) {
    console.log(`\n📨 New message: [Invalid data]`);
  }
  process.stdout.write("> ");
});

socket.on("userJoined", (data) => {
  console.log(`\n👋 User joined: ${data.userId}`);
  process.stdout.write("> ");
});

socket.on("userLeft", (data) => {
  console.log(`\n👋 User left: ${data.userId}`);
  process.stdout.write("> ");
});

socket.on("connect_error", (error) => {
  console.error("❌ Connection failed:", error.message);
  process.exit(1);
});

socket.on("disconnect", () => {
  console.log("\n❌ Disconnected from server");
  process.exit();
});

function startChat() {
  process.stdout.write("> ");

  rl.on("line", (input) => {
    const content = input.trim();
    if (content) {
      socket.emit(
        "createMessage",
        {
          content,
          chatId: CONFIG.chatId,
        },
        (response) => {
          if (response?.success) {
            console.log(`📤 Sent: ${content}`);
          } else {
            console.error(`❌ Send failed: ${response?.error}`);
          }
        }
      );
    }
    process.stdout.write("> ");
  });
}

process.on("SIGINT", () => {
  console.log("\n👋 Leaving chat...");
  socket.emit("leaveChat", { chatId: CONFIG.chatId }, () => {
    socket.disconnect();
    process.exit();
  });
});
