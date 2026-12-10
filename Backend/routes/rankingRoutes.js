const express = require("express");

const {
  getLeaderboard
} = require("../controllers/rankingController");

const protect =
  require("../middleware/authMiddleware");

const router = express.Router();

// GET LEADERBOARD
router.get(
  "/leaderboard",
  protect,
  getLeaderboard
);

module.exports = router;