const express = require("express");
const router = express.Router();

const { getOwnerDashboard } = require("../controllers/ownerController");

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get(
  "/dashboard",
  verifyToken,
  authorizeRoles(3),
  getOwnerDashboard
);

module.exports = router;