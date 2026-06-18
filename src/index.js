// src/index.js
import dotenv from 'dotenv';
dotenv.config(); // Loads environment variables from .env
import app from './app.js'; // Import the Express app configuration
import http from 'http';
import { Server } from 'socket.io';
const PORT = process.env.PORT || 5000; // Default port if not set in .env


// Create HTTP server from Express app
const server = http.createServer(app);

// Attach Socket.IO to the server
export const io = new Server(server, {
  cors: {
 origin: "http://localhost:5173", // your React frontend
    methods: ["GET", "POST"],
  }
});


// Handle WebSocket connections
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // User joins their order room
  socket.on("joinOrderRoom", (orderId) => {
    socket.join(`order_${orderId}`);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Start the server
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
