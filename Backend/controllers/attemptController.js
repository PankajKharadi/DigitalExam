const Attempt = require("../models/Attempt");

const {
  activeTests
} = require("./aiTestController");

const getMyAttempts = async (req, res) => {
  try {
    const attempts = await Attempt.find({
      user: req.user.userId
    })
      .populate("exam", "name")
      .populate("subject", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      attempts
    });

  } catch (error) {
    console.error("Get Attempts Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch attempt history"
    });
  }
};

// =========================
// SUBMIT AI TEST
// =========================

const submitTest = async (req, res) => {
  try {

    const {
      testId,
      answers,
      timeTaken
    } = req.body;


    // =========================
    // VALIDATION
    // =========================

    if (!testId || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: "Test ID and answers are required"
      });
    }


    // =========================
    // GET TEMPORARY AI TEST
    // =========================

    const test = activeTests.get(testId);


    if (!test) {
      return res.status(404).json({
        success: false,
        message:
          "Test not found or test has expired"
      });
    }


    // =========================
    // CHECK USER
    // =========================

    if (
      String(test.userId) !==
      String(req.user.userId)
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not authorized to submit this test"
      });
    }


    // =========================
    // QUESTIONS
    // =========================

    const questions =
      test.questions;


    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    let score = 0;
    let totalMarks = 0;


    // =========================
    // CHECK ANSWERS
    // =========================

    questions.forEach(
      (question, index) => {

        const marks =
          Number(question.marks) || 1;

        const negativeMarks =
          Number(question.negativeMarks) || 0.25;


        totalMarks += marks;


        const submittedAnswer =
          answers.find(
            (answer) =>
              Number(answer.questionIndex) ===
              index
          );


        // =========================
        // SKIPPED
        // =========================

        if (
          !submittedAnswer ||
          submittedAnswer.selectedAnswer === null ||
          submittedAnswer.selectedAnswer === undefined ||
          submittedAnswer.selectedAnswer === ""
        ) {

          skippedCount++;

          return;
        }


        const selectedAnswer =
          Number(
            submittedAnswer.selectedAnswer
          );


        // =========================
        // CORRECT
        // =========================

        if (
          selectedAnswer ===
          Number(question.correctAnswer)
        ) {

          correctCount++;

          score += marks;

        }


        // =========================
        // WRONG
        // =========================

        else {

          wrongCount++;

          score -= negativeMarks;

        }

      }
    );


    // =========================
    // MINIMUM SCORE = 0
    // =========================

    if (score < 0) {
      score = 0;
    }


    // =========================
    // PERCENTAGE
    // =========================

    const percentage =
      totalMarks > 0
        ? Number(
            (
              (score / totalMarks) *
              100
            ).toFixed(2)
          )
        : 0;


    // =========================
    // SAVE RESULT
    // =========================

    const attempt =
      await Attempt.create({

        user:
          req.user.userId,

        exam:
          test.exam,

        subject:
          test.subject,

        totalQuestions:
          questions.length,

        correctCount:
          correctCount,

        wrongCount:
          wrongCount,

        skippedCount:
          skippedCount,

        score:
          Number(score.toFixed(2)),

        totalMarks:
          totalMarks,

        percentage:
          percentage,

        timeTaken:
          Number(timeTaken) || 0

      });


    // =========================
    // DELETE TEMPORARY TEST
    // =========================

    activeTests.delete(testId);


    // =========================
    // SEND RESULT
    // =========================

    return res.status(201).json({

      success: true,

      message:
        "Test submitted successfully",

      result: {

        attemptId:
          attempt._id,

        totalQuestions:
          questions.length,

        correctCount:
          correctCount,

        wrongCount:
          wrongCount,

        skippedCount:
          skippedCount,

        score:
          Number(score.toFixed(2)),

        totalMarks:
          totalMarks,

        percentage:
          percentage,

        timeTaken:
          Number(timeTaken) || 0

      }

    });

  } catch (error) {

    console.error(
      "Submit Test Error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        error.message ||
        "Server error"

    });

  }
};


module.exports = {
  submitTest,
  getMyAttempts
};