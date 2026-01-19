const express = require("express");
const router = express.Router();

const { login, protectedRoute } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");


router.post("/login", login);


router.get(
  "/profile",
  authMiddleware,
  allowRoles("user", "admin", "manager"),
  (req, res) => {
    res.json({
      message: "Profile accessed successfully",
      user: req.user
    });
  }
);


router.get(
  "/protected",
  authMiddleware,
  protectedRoute
);


router.get(
  "/admin/dashboard",
  authMiddleware,
  allowRoles("admin"),
  (req, res) => {
    res.json({ message: "Admin dashboard access granted" });
  }
);

router.get(
  "/manager/reports",
  authMiddleware,
  allowRoles("manager", "admin"),
  (req, res) => {
    res.json({ message: "Manager reports access granted" });
  }
);

module.exports = router;
