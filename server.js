require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

// FIXED CORS — allows React on port 3001 to access backend on 3000
app.use(cors({
  origin: "http://localhost:3001",
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

// Body parser
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/libraryapp")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));

// Routes
const userRoutes = require("./routes/userRoutes");
const bookRoutes = require("./routes/bookRoutes");

app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
