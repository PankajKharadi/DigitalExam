const express = require("express");

const {
  createQuestion,
  getQuestionsBySubject,
  getQuestionsWithAnswers
} = require("../controllers/questionController");

const router = express.Router();

router.post("/", createQuestion);

router.get(
  "/subject/:subjectId",
  getQuestionsBySubject
);

router.get(
  "/subject/:subjectId/answers",
  getQuestionsWithAnswers
);

module.exports = router;