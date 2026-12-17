const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/database");
const userRoutes = require("./routes/userRoutes");
const providerRoutes = require("./routes/providerRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/providers", providerRoutes);
app.use("/api/vehicles", vehicleRoutes);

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