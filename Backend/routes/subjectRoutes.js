const express = require("express");

const {
  createSubject,
  getSubjectsByExam
} = require("../controllers/subjectController");

const router = express.Router();

router.post("/", createSubject);

router.get("/exam/:examId", getSubjectsByExam);

module.exports = router;