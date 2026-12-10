
// const User = require("../models/User");

// const {
//   generateTopicExplanation,
//   generateTopicTestQuestions
// } = require("../services/smartStudyService");


// // ==========================================
// // LEARN TOPIC
// // ==========================================

// const learnTopic = async (req, res) => {
//   try {

//     const {
//       topic
//     } = req.body;

//     if (
//       !topic ||
//       !topic.trim()
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Topic is required"
//       });
//     }

//     const user =
//       await User.findById(
//         req.user.userId
//       );

//     const languageMap = {
//       en: "English",
//       gu: "Gujarati",
//       hi: "Hindi"
//     };

//     const language =
//       languageMap[
//         user?.preferredLanguage
//       ] || "English";

//     const explanation =
//       await generateTopicExplanation({
//         topic: topic.trim(),
//         language
//       });

//     return res.status(200).json({
//       success: true,
//       topic: explanation
//     });

//   } catch (error) {

//     console.error(
//       "Learn Topic Controller Error:",
//       error
//     );

//     return res.status(500).json({
//       success: false,
//       message:
//         error.message ||
//         "Unable to learn topic"
//     });
//   }
// };


// // ==========================================
// // TOPIC TEST
// // ==========================================

// const topicTest = async (req, res) => {
//   try {

//     const {
//       topic,
//       numberOfQuestions,
//       difficulty
//     } = req.body;

//     if (
//       !topic ||
//       !topic.trim() ||
//       !numberOfQuestions ||
//       !difficulty
//     ) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Topic, number of questions and difficulty are required"
//       });
//     }

//     const questionCount =
//       Number(numberOfQuestions);

//     if (
//       !Number.isInteger(questionCount) ||
//       questionCount < 1 ||
//       questionCount > 50
//     ) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Number of questions must be between 1 and 50"
//       });
//     }

//     const allowedDifficulty = [
//       "easy",
//       "medium",
//       "hard"
//     ];

//     const selectedDifficulty =
//       String(difficulty).toLowerCase();

//     if (
//       !allowedDifficulty.includes(
//         selectedDifficulty
//       )
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid difficulty"
//       });
//     }

//     const user =
//       await User.findById(
//         req.user.userId
//       );

//     const languageMap = {
//       en: "English",
//       gu: "Gujarati",
//       hi: "Hindi"
//     };

//     const language =
//       languageMap[
//         user?.preferredLanguage
//       ] || "English";

//     const questions =
//       await generateTopicTestQuestions({
//         topic: topic.trim(),
//         numberOfQuestions: questionCount,
//         difficulty: selectedDifficulty,
//         language
//       });

//     return res.status(200).json({
//       success: true,
//       topic: topic.trim(),
//       questions
//     });

//   } catch (error) {

//     console.error(
//       "Topic Test Controller Error:",
//       error
//     );

//     return res.status(500).json({
//       success: false,
//       message:
//         error.message ||
//         "Unable to generate topic test"
//     });
//   }
// };


// module.exports = {
//   learnTopic,
//   topicTest
// };



const crypto = require("crypto");

const User = require("../models/User");
const Attempt = require("../models/Attempt");

const {
  generateTopicExplanation,
  generateTopicTestQuestions
} = require("../services/smartTestServices");


// ==========================================
// TEMPORARY TOPIC TEST STORAGE
// ==========================================

const activeTopicTests = new Map();


// ==========================================
// LEARN TOPIC
// ==========================================

const learnTopic = async (req, res) => {
  try {

    const { topic } = req.body;

    if (!topic || !topic.trim()) {
      return res.status(400).json({
        success: false,
        message: "Topic is required"
      });
    }

    const user = await User.findById(
      req.user.userId
    );

    const languageMap = {
      en: "English",
      gu: "Gujarati",
      hi: "Hindi"
    };

    const language =
      languageMap[user?.preferredLanguage] ||
      "English";

    const explanation =
      await generateTopicExplanation({
        topic: topic.trim(),
        language
      });

    return res.status(200).json({
      success: true,
      topic: explanation
    });

  } catch (error) {

    console.error(
      "Learn Topic Controller Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to learn topic"
    });
  }
};


// ==========================================
// GENERATE TOPIC TEST
// ==========================================

const topicTest = async (req, res) => {
  try {

    const {
      topic,
      numberOfQuestions,
      difficulty
    } = req.body;

    // ======================================
    // VALIDATION
    // ======================================

    if (
      !topic ||
      !topic.trim() ||
      !numberOfQuestions ||
      !difficulty
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Topic, number of questions and difficulty are required"
      });
    }

    const questionCount =
      Number(numberOfQuestions);

    if (
      !Number.isInteger(questionCount) ||
      questionCount < 1 ||
      questionCount > 50
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Number of questions must be between 1 and 50"
      });
    }


    // ======================================
    // DIFFICULTY
    // ======================================

    const allowedDifficulty = [
      "easy",
      "medium",
      "hard"
    ];

    const selectedDifficulty =
      String(difficulty).toLowerCase();

    if (
      !allowedDifficulty.includes(
        selectedDifficulty
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid difficulty"
      });
    }


    // ======================================
    // GET USER
    // ======================================

    const user =
      await User.findById(
        req.user.userId
      );

    const languageMap = {
      en: "English",
      gu: "Gujarati",
      hi: "Hindi"
    };

    const language =
      languageMap[
        user?.preferredLanguage
      ] || "English";


    // ======================================
    // GENERATE QUESTIONS
    // ======================================

    console.log(
      `Generating ${questionCount} ${language} topic questions...`
    );

    const questions =
      await generateTopicTestQuestions({
        topic: topic.trim(),
        numberOfQuestions:
          questionCount,
        difficulty:
          selectedDifficulty,
        language
      });


    // ======================================
    // CREATE TEST ID
    // ======================================

    const testId =
      crypto.randomUUID();


    // ======================================
    // STORE COMPLETE TEST
    // ======================================

    activeTopicTests.set(
      testId,
      {
        userId:
          req.user.userId,

        topic:
          topic.trim(),

        difficulty:
          selectedDifficulty,

        questions,

        createdAt:
          Date.now()
      }
    );


    // ======================================
    // SEND QUESTIONS
    // ======================================
    //
    // Instant feedback ke liye:
    // correctAnswer + explanation
    // frontend ko bhejna zaroori hai.
    //
    // ======================================

    const publicQuestions =
      questions.map(
        (question) => ({
          questionText:
            question.questionText,

          options:
            question.options,

          correctAnswer:
            Number(
              question.correctAnswer
            ),

          explanation:
            question.explanation || "",

          marks:
            Number(question.marks) || 1,

          negativeMarks:
            Number(
              question.negativeMarks
            ) || 0.25
        })
      );


    // ======================================
    // RESPONSE
    // ======================================

    return res.status(200).json({

      success: true,

      message:
        "Topic test generated successfully",

      testId,

      topic:
        topic.trim(),

      difficulty:
        selectedDifficulty,

      totalQuestions:
        publicQuestions.length,

      questions:
        publicQuestions

    });

  } catch (error) {

    console.error(
      "Topic Test Generation Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to generate topic test"
    });
  }
};


// ==========================================
// SUBMIT TOPIC TEST
// ==========================================

const submitTopicTest = async (
  req,
  res
) => {

  try {

    const {
      testId,
      answers,
      timeTaken
    } = req.body;


    // ======================================
    // VALIDATION
    // ======================================

    if (
      !testId ||
      !Array.isArray(answers)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Test ID and answers are required"
      });
    }


    // ======================================
    // FIND TEST
    // ======================================

    const test =
      activeTopicTests.get(testId);

    if (!test) {
      return res.status(404).json({
        success: false,
        message:
          "Topic test not found or expired"
      });
    }


    // ======================================
    // USER CHECK
    // ======================================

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


    // ======================================
    // CALCULATE RESULT
    // ======================================

    const questions =
      test.questions;

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    let score = 0;
    let totalMarks = 0;


    questions.forEach(
      (question, index) => {

        const marks =
          Number(question.marks) || 1;

        const negativeMarks =
          Number(
            question.negativeMarks
          ) || 0.25;

        totalMarks += marks;


        const submittedAnswer =
          answers.find(
            (answer) =>
              Number(
                answer.questionIndex
              ) === index
          );


        // ==================================
        // SKIPPED
        // ==================================

        if (
          !submittedAnswer ||
          submittedAnswer.selectedAnswer ===
            null ||
          submittedAnswer.selectedAnswer ===
            undefined ||
          submittedAnswer.selectedAnswer ===
            ""
        ) {

          skippedCount++;

          return;
        }


        const selectedAnswer =
          Number(
            submittedAnswer.selectedAnswer
          );


        // ==================================
        // CORRECT
        // ==================================

        if (
          selectedAnswer ===
          Number(
            question.correctAnswer
          )
        ) {

          correctCount++;

          score += marks;

        }


        // ==================================
        // WRONG
        // ==================================

        else {

          wrongCount++;

          score -= negativeMarks;

        }

      }
    );


    // Score cannot be negative
    if (score < 0) {
      score = 0;
    }


    // ======================================
    // PERCENTAGE
    // ======================================

    const percentage =
      totalMarks > 0
        ? Number(
            (
              (score / totalMarks) *
              100
            ).toFixed(2)
          )
        : 0;


    // ======================================
    // SAVE ATTEMPT
    // ======================================

    const attempt =
      await Attempt.create({

        user:
          req.user.userId,

        testType:
          "topic",

        topic:
          test.topic,

        totalQuestions:
          questions.length,

        correctCount,

        wrongCount,

        skippedCount,

        score:
          Number(
            score.toFixed(2)
          ),

        totalMarks,

        percentage,

        timeTaken:
          Number(timeTaken) || 0

      });


    // ======================================
    // DELETE TEST
    // ======================================

    activeTopicTests.delete(
      testId
    );


    // ======================================
    // RESPONSE
    // ======================================

    return res.status(201).json({

      success: true,

      message:
        "Topic test submitted successfully",

      result: {

        attemptId:
          attempt._id,

        topic:
          test.topic,

        totalQuestions:
          questions.length,

        correctCount,

        wrongCount,

        skippedCount,

        score:
          Number(
            score.toFixed(2)
          ),

        totalMarks,

        percentage,

        timeTaken:
          Number(timeTaken) || 0

      }

    });

  } catch (error) {

    console.error(
      "Submit Topic Test Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to submit topic test"
    });
  }
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  learnTopic,
  topicTest,
  submitTopicTest,
  activeTopicTests
};


