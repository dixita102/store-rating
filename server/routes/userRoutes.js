const express = require("express");
const router = express.Router();

const { getStores,
    addRating,
    updateRating,
 } = require("../controllers/userController");
const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Get All Stores
router.get(
  "/stores",
  verifyToken,
  authorizeRoles(2),
  getStores
);

router.post(
  "/rating",
  verifyToken,
  authorizeRoles(2),
  addRating
);

router.put(
  "/rating",
  verifyToken,
  authorizeRoles(2),
  updateRating
);

module.exports = router;