import { io } from "socket.io-client";


// ==================================================
// Socket Connection
// ==================================================

const socket = io("http://localhost:5000", {
    autoConnect: true,
});

export default socket;