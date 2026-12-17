const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AutoResQ backend is connected!",
    });
});

app.get("/", (req, res) => {
    res.send("Welcome to AutoResQ API!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`AutoResQ server running on port ${PORT}`);
    });
};

startServer();