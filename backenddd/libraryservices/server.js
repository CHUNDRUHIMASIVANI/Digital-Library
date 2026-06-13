require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const bookRoutes = require("./routes/BookRoutes");
const userRoutes = require("./routes/UserRoutes");

const app = express();

// Connect MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Default Route
app.get("/", (req, res) => {
    res.send("📚 Digital Library Backend Running Successfully 🚀");
});

// Routes
app.use("/books", bookRoutes);

app.use("/users", userRoutes);

// Server
const PORT = process.env.PORT || 8002;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});