const express = require("express");

const {
  generateAITest
} = require("../controllers/aiTestController");

const protect =
  require("../middleware/authMiddleware");

const router = express.Router();


router.post(
  "/generate",
  protect,
  generateAITest
);


module.exports = router;