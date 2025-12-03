const express = require("express");
const cors = require("cors");
const path = require("path");
const sequelize = require("../src/database/config/dbConfig");
const authRoutes = require("./routes/authRoutes"); 
const userRoutes = require("./routes/userRoutes");
const hrRoutes = require("./routes/hrRoutes");
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? false 
    : "http://localhost:5173",
  methods: ["POST", "PUT", "DELETE", "GET", "OPTIONS"],
  credentials: true
}));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/hr", hrRoutes);

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../dist')));

// Handle React routing
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../dist', 'index.html'));
});

sequelize.authenticate()
  .then(() => {
    console.log("Database connected!");
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log("Models synced!");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Frontend: http://localhost:${PORT}`);
      console.log(`API: http://localhost:${PORT}/api`);
    });
  })
  .catch(err => console.log("Error starting server:", err));