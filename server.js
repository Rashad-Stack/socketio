const readline = require("readline");
const { io } = require("socket.io-client");

// Configuration - Edit these values
const CONFIG = {
  token:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjOTY1N2MwYS1hY2U4LTQyMTItOThjZC04MWZlNzM5NGMwZjkiLCJlbWFpbCI6bnVsbCwicGhvbmUiOiIrMTg3Nzc4MDQyMzYiLCJpYXQiOjE3NjY4MzU0NDcsImV4cCI6MTc2NjkyMTg0N30.EH_58r9uaiVQfYMeWxHeM18w2T0iXQGjrbKbfhrDNxw",
  url: "http://localhost:3000/api/v1/message",
  chatId: "ba9c17d9-8044-4176-9083-13ecc2b8347f",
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

const socket = io(CONFIG.url, {
  auth: { token: CONFIG.token },
});

socket.on("connect", () => {
  console.log("✅ Connected to server!");

  socket.emit("joinChat", { chatId: CONFIG.chatId }, (response) => {
    if (response?.success) {
      console.log(`📍 Joined chat: ${CONFIG.chatId}`);
      console.log("\n💬 Chat is live! Type messages:\n");
      startChat();
    } else {
      console.error("❌ Failed to join chat:", response?.error);
      process.exit(1);
    }
  });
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
