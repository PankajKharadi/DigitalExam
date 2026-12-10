// const express = require("express");

// const {
//   submitTest,
//   getMyAttempts
// } = require("../controllers/attemptController");

// const protect = require("../middleware/authMiddleware");

// const router = express.Router();

// router.post(
//   "/submit",
//   protect,
//   submitTest
// );

// module.exports = router;

const express = require("express");

const {
  submitTest,
  getMyAttempts
} = require("../controllers/attemptController");

const protect =
  require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/submit",
  protect,
  submitTest
);

router.get(
  "/my-attempts",
  protect,
  getMyAttempts
);

module.exports = router;