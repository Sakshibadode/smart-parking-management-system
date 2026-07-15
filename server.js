const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
console.log("***** MY SERVER.JS IS RUNNING *****");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const parkingRoutes = require("./routes/parkingRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");


console.log("User Routes Loaded");

const path = require("path");

dotenv.config({
    path: path.join(__dirname, ".env")
});


connectDB();

const app = express();
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());

const PORT = 5001;

app.get("/", (req, res) => {
    res.send("Hello Sakshi! Express Server Working");
});
app.use("/api/users", userRoutes);
app.use("/api/parking", parkingRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});