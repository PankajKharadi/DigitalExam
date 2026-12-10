
// const express = require("express");

// const {
//   learnTopic,
//   topicTest
// } = require("../controllers/smartStudyController");

// const protect =
//   require("../middleware/authMiddleware");

// const router = express.Router();


// // Learn Topic
// router.post(
//   "/learn",
//   protect,
//   learnTopic
// );


// // Topic Test
// router.post(
//   "/test",
//   protect,
//   topicTest
// );


// module.exports = router;




const express = require("express");

const {
  learnTopic,
  topicTest,
  submitTopicTest
} = require("../controllers/smartStudyController");

const protect =
  require("../middleware/authMiddleware");

const router = express.Router();


// ===============================
// Learn Topic
// ===============================

router.post(
  "/learn",
  protect,
  learnTopic
);


// ===============================
// Topic Test Generate
// ===============================

router.post(
  "/test",
  protect,
  topicTest
);


// ===============================
// Topic Test Submit
// ===============================

router.post(
  "/test/submit",
  protect,
  submitTopicTest
);


module.exports = router;

