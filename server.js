import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
app.use(cors());

const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "https://client-zeta-seven-35.vercel.app",
    },
});

io.on("connection", (socket) => {
    const username = socket.handshake.auth.username;
    console.log("Connected:", socket.id);

    socket.on("send-message", (message) => {
        io.emit("receive-message", {
            username,
            text: message,
            time: new Date().toLocaleTimeString(),
        });
    });

    socket.on("disconnect", () => {
        console.log("Disconnected id:", socket.id);
        console.log("Disconnected username:", username);
    });
});

httpServer.listen(3000, () => {
    console.log("Server running on port 3000");
});
