
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("User Authentication API is Running!");
});

// Authentication routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5001;

// Start server
async function startServer() {
    try {
        console.log("Connecting to MongoDB...");

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);

        if (error.reason && error.reason.servers) {
            for (const server of error.reason.servers.values()) {
                console.log("Server:", server.address);
                console.log(
                    "Reason:",
                    server.error?.message || "No additional details"
                );
            }
        }
    }
}

startServer();