const express = require("express");
const router = express.Router();

const { 
    getDashboard, 
    addStore, 
    getAllStores, 
    getAllUsers, 
    searchStores, 
    searchUsers,
    addStoreOwner,
    assignStoreOwner,
    addUser,
} = require("../controllers/adminController");
const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/test", (req, res) => {
  res.json({
    message: "Admin Route Working"
  });
});

// Dashboard (Admin Only)
router.get(
  "/dashboard",
  verifyToken,
  authorizeRoles(1),
  getDashboard
);

// Add Store
router.post(
  "/store",
  verifyToken,
  authorizeRoles(1),
  addStore
);

// List All Stores
router.get(
  "/stores",
  verifyToken,
  authorizeRoles(1),
  getAllStores
);

router.get(
  "/users",
  verifyToken,
  authorizeRoles(1),
  getAllUsers
);

router.get(
  "/stores/search",
  verifyToken,
  authorizeRoles(1),
  searchStores
);

router.get(
  "/users/search",
  verifyToken,
  authorizeRoles(1),
  searchUsers
);

router.post(
  "/owner",
  verifyToken,
  authorizeRoles(1),
  addStoreOwner
);

router.put(
  "/assign-owner",
  verifyToken,
  authorizeRoles(1),
  assignStoreOwner
);

router.post(
  "/user",
  verifyToken,
  authorizeRoles(1),
  addUser
);

module.exports = router;
