const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const verifyToken = require("./middleware/authMiddleware");
const authorizeRoles = require("./middleware/roleMiddleware");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const ownerRoutes = require("./routes/ownerRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/owner", ownerRoutes);

app.get("/api/profile", verifyToken, (req, res) => {
  res.json({
    message: "Protected Route",
    user: req.user
  });
});

// Admin only
app.get(
  "/api/admin",
  verifyToken,
  authorizeRoles(1),
  (req, res) => {
    res.json({
      message: "Welcome Admin"
    });
  }
);

// Normal User only
app.get(
  "/api/user",
  verifyToken,
  authorizeRoles(2),
  (req, res) => {
    res.json({
      message: "Welcome User"
    });
  }
);

// Store Owner only
app.get(
  "/api/owner",
  verifyToken,
  authorizeRoles(3),
  (req, res) => {
    res.json({
      message: "Welcome Store Owner"
    });
  }
);

app.get("/", (req, res) => {
    res.send("Store Rating API is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});