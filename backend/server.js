import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./src/config/db.js";

import authRoutes from "./src/routes/authRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import projectRoutes from "./src/routes/projectRoutes.js";
import taskRoutes from "./src/routes/taskRoutes.js";
import commentRoutes from "./src/routes/commentRoutes.js";
import path from "path";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;


// ==================================================
// CORS
// ==================================================

app.use(
    cors({
        origin: "http://localhost:5173",
    })
);


// ==================================================
// Middleware
// ==================================================

app.use(express.json());

app.use(
    "/uploads",
    express.static(
        path.join(
            process.cwd(),
            "uploads"
        )
    )
);


app.use(express.json());

app.use(
    "/uploads",
    express.static(
        path.join(
            process.cwd(),
            "uploads"
        )
    )
);


// Routes
app.use("/api/auth", authRoutes);
// ==================================================
// Routes
// ==================================================

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", taskRoutes);
app.use("/api", commentRoutes);


// ==================================================
// Root
// ==================================================

app.get("/", (req, res) => {

    res.json({
        message:
            "Project Management Tool API is running",
    });

});


// ==================================================
// HTTP Server
// ==================================================

const server = http.createServer(app);


// ==================================================
// Socket.IO
// ==================================================

const io = new Server(server, {

    cors: {
        origin: "http://localhost:5173",
        methods: [
            "GET",
            "POST",
            "PUT",
            "DELETE",
        ],
    },

});


// ==================================================
// Socket Connection
// ==================================================

io.on("connection", (socket) => {

    console.log(
        "User connected:",
        socket.id
    );


    // ========================================
    // Join Project Room
    // ========================================

    socket.on(
        "join-project",
        (projectId) => {

            socket.join(
                `project-${projectId}`
            );

            console.log(
                `Socket ${socket.id} joined project-${projectId}`
            );

        }
    );


    // ========================================
    // Leave Project Room
    // ========================================

    socket.on(
        "leave-project",
        (projectId) => {

            socket.leave(
                `project-${projectId}`
            );

        }
    );


    // ========================================
    // Disconnect
    // ========================================

    socket.on("disconnect", () => {

        console.log(
            "User disconnected:",
            socket.id
        );

    });

});


 // Make io available to controllers
app.set("io", io);


// ==================================================
// Database
// ==================================================

connectDB();


// ==================================================
// Start Server
// ==================================================

server.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});