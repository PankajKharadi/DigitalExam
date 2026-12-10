// // const crypto = require("crypto");

// // const Exam = require("../models/Exam");
// // const Subject = require("../models/Subject");

// // const  generateQuestions = require("../services/aiServices");


// // // Temporary memory storage
// // const activeTests = new Map();


// // // =========================
// // // GENERATE AI TEST
// // // =========================

// // const generateAITest = async (req, res) => {

// //   try {

// //     const {
// //       exam,
// //       subject,
// //       numberOfQuestions,
// //       difficulty
// //     } = req.body;


// //     // =========================
// //     // VALIDATION
// //     // =========================

// //     if (
// //       !exam ||
// //       !subject ||
// //       !numberOfQuestions ||
// //       !difficulty
// //     ) {

// //       return res.status(400).json({
// //         success: false,
// //         message:
// //           "Exam, subject, number of questions and difficulty are required"
// //       });

// //     }


// //     const questionCount =
// //       Number(numberOfQuestions);


// //     if (
// //       !Number.isInteger(questionCount) ||
// //       questionCount < 1 ||
// //       questionCount > 100
// //     ) {

// //       return res.status(400).json({
// //         success: false,
// //         message:
// //           "Number of questions must be between 1 and 100"
// //       });

// //     }


// //     const allowedDifficulty = [
// //       "easy",
// //       "medium",
// //       "hard"
// //     ];


// //     if (
// //       !allowedDifficulty.includes(
// //         difficulty.toLowerCase()
// //       )
// //     ) {

// //       return res.status(400).json({
// //         success: false,
// //         message:
// //           "Invalid difficulty"
// //       });

// //     }


// //     // =========================
// //     // FIND EXAM
// //     // =========================

// //     const existingExam =
// //       await Exam.findById(exam);


// //     if (!existingExam) {

// //       return res.status(404).json({
// //         success: false,
// //         message: "Exam not found"
// //       });

// //     }


// //     // =========================
// //     // FIND SUBJECT
// //     // =========================

// //     const existingSubject =
// //       await Subject.findById(subject);


// //     if (!existingSubject) {

// //       return res.status(404).json({
// //         success: false,
// //         message: "Subject not found"
// //       });

// //     }


// //     // =========================
// //     // GENERATE QUESTIONS
// //     // =========================

// //     console.log(
// //       `Generating ${questionCount} AI questions...`
// //     );


// //     const questions =
// //       await generateQuestions({

// //         examName: existingExam.name,

// //         subjectName:
// //           existingSubject.name,

// //         numberOfQuestions:
// //           questionCount,

// //         difficulty:
// //           difficulty.toLowerCase()

// //       });


// //     // =========================
// //     // CHECK QUESTION COUNT
// //     // =========================

// //     if (
// //       !Array.isArray(questions) ||
// //       questions.length !== questionCount
// //     ) {

// //       return res.status(500).json({
// //         success: false,
// //         message:
// //           "AI did not generate the requested number of questions"
// //       });

// //     }


// //     // =========================
// //     // CREATE TEST ID
// //     // =========================

// //     const testId =
// //       crypto.randomUUID();


// //     // =========================
// //     // STORE TEMPORARILY
// //     // =========================

// //     activeTests.set(
// //       testId,
// //       {
// //         userId: req.user.userId,

// //         exam: exam,

// //         subject: subject,

// //         questions,

// //         createdAt: Date.now()
// //       }
// //     );


// //     // =========================
// //     // REMOVE ANSWERS
// //     // FROM FRONTEND RESPONSE
// //     // =========================

// //     const publicQuestions =
// //       questions.map(
// //         (question) => ({

// //           questionText:
// //             question.questionText,

// //           options:
// //             question.options,

// //           marks:
// //             question.marks,

// //           negativeMarks:
// //             question.negativeMarks

// //         })
// //       );


// //     // =========================
// //     // RESPONSE
// //     // =========================

// //     res.status(200).json({

// //       success: true,

// //       message:
// //         "AI test generated successfully",

// //       testId,

// //       questions:
// //         publicQuestions,

// //       totalQuestions:
// //         publicQuestions.length

// //     });

// //   } catch (error) {

// //     console.error(
// //       "AI Test Generation Error:",
// //       error
// //     );

// //     res.status(500).json({

// //       success: false,

// //       message:
// //         "Unable to generate AI test"

// //     });

// //   }

// // };


// // module.exports = {
// //   generateAITest,
// //   activeTests
// // };

// const crypto = require("crypto");

// const Exam = require("../models/Exam");
// const Subject = require("../models/Subject");

// const {
//   generateQuestions
// } = require("../services/aiServices");

// // Temporary memory storage
// const activeTests = new Map();


// // =========================
// // GENERATE AI TEST
// // =========================

// const generateAITest = async (req, res) => {
//   try {

//     const {
//       exam,
//       subject,
//       numberOfQuestions,
//       difficulty
//     } = req.body;


//     // =========================
//     // VALIDATION
//     // =========================

//     if (
//       !exam ||
//       !subject ||
//       !numberOfQuestions ||
//       !difficulty
//     ) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Exam, subject, number of questions and difficulty are required"
//       });
//     }


//     const questionCount =
//       Number(numberOfQuestions);


//     if (
//       !Number.isInteger(questionCount) ||
//       questionCount < 1 ||
//       questionCount > 100
//     ) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Number of questions must be between 1 and 100"
//       });
//     }


//     // =========================
//     // DIFFICULTY VALIDATION
//     // =========================

//     const allowedDifficulty = [
//       "easy",
//       "medium",
//       "hard"
//     ];


//     const selectedDifficulty =
//       difficulty.toLowerCase();


//     if (
//       !allowedDifficulty.includes(
//         selectedDifficulty
//       )
//     ) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Invalid difficulty"
//       });
//     }


//     // =========================
//     // FIND EXAM
//     // =========================

//     const existingExam =
//       await Exam.findById(exam);


//     if (!existingExam) {
//       return res.status(404).json({
//         success: false,
//         message:
//           "Exam not found"
//       });
//     }


//     // =========================
//     // FIND SUBJECT
//     // =========================

//     const existingSubject =
//       await Subject.findById(subject);


//     if (!existingSubject) {
//       return res.status(404).json({
//         success: false,
//         message:
//           "Subject not found"
//       });
//     }


//     // =========================
//     // GENERATE AI QUESTIONS
//     // =========================

//     console.log(
//       `Generating ${questionCount} AI questions...`
//     );


//     const questions =
//       await generateQuestions({
//         examName:
//           existingExam.name,

//         subjectName:
//           existingSubject.name,

//         numberOfQuestions:
//           questionCount,

//         difficulty:
//           selectedDifficulty
//       });


//     // =========================
//     // CHECK AI RESPONSE
//     // =========================

//     if (
//       !Array.isArray(questions) ||
//       questions.length !== questionCount
//     ) {
//       return res.status(500).json({
//         success: false,
//         message:
//           "AI did not generate the requested number of questions"
//       });
//     }


//     // =========================
//     // CREATE UNIQUE TEST ID
//     // =========================

//     const testId =
//       crypto.randomUUID();


//     // =========================
//     // STORE TEST TEMPORARILY
//     // =========================

//     activeTests.set(
//       testId,
//       {
//         userId:
//           req.user.userId,

//         exam:
//           exam,

//         subject:
//           subject,

//         questions:
//           questions,

//         createdAt:
//           Date.now()
//       }
//     );


//     // =========================
//     // REMOVE CORRECT ANSWERS
//     // =========================
//     // Correct answers will remain
//     // only in backend memory.

//     const publicQuestions =
//       questions.map(
//         (question) => ({
//           questionText:
//             question.questionText,

//           options:
//             question.options,

//           marks:
//             question.marks,

//           negativeMarks:
//             question.negativeMarks
//         })
//       );


//     // =========================
//     // SEND RESPONSE
//     // =========================

//     return res.status(200).json({

//       success:
//         true,

//       message:
//         "AI test generated successfully",

//       testId:
//         testId,

//       questions:
//         publicQuestions,

//       totalQuestions:
//         publicQuestions.length

//     });

//   } catch (error) {

//     console.error(
//       "AI Test Generation Error:",
//       error
//     );

//     return res.status(500).json({

//       success:
//         false,

//       message:
//         error.message ||
//         "Unable to generate AI test"

//     });
//   }
// };


// // =========================
// // EXPORT
// // =========================

// module.exports = {
//   generateAITest,
//   activeTests
// };


// new code

const crypto = require("crypto");

const Exam = require("../models/Exam");
const Subject = require("../models/Subject");
const User = require("../models/User");

const {
  generateQuestions
} = require("../services/aiServices");

// Temporary memory storage
const activeTests = new Map();


// =========================
// GENERATE AI TEST
// =========================

const generateAITest = async (req, res) => {
  try {

    const {
      exam,
      subject,
      numberOfQuestions,
      difficulty
    } = req.body;


    // =========================
    // VALIDATION
    // =========================

    if (
      !exam ||
      !subject ||
      !numberOfQuestions ||
      !difficulty
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Exam, subject, number of questions and difficulty are required"
      });
    }


    const questionCount =
      Number(numberOfQuestions);


    if (
      !Number.isInteger(questionCount) ||
      questionCount < 1 ||
      questionCount > 100
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Number of questions must be between 1 and 100"
      });
    }


    // =========================
    // DIFFICULTY VALIDATION
    // =========================

    const allowedDifficulty = [
      "easy",
      "medium",
      "hard"
    ];

    const selectedDifficulty =
      difficulty.toLowerCase();


    if (
      !allowedDifficulty.includes(
        selectedDifficulty
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid difficulty"
      });
    }


    // =========================
    // FIND EXAM
    // =========================

    const existingExam =
      await Exam.findById(exam);


    if (!existingExam) {
      return res.status(404).json({
        success: false,
        message:
          "Exam not found"
      });
    }


    // =========================
    // FIND SUBJECT
    // =========================

    const existingSubject =
      await Subject.findById(subject);


    if (!existingSubject) {
      return res.status(404).json({
        success: false,
        message:
          "Subject not found"
      });
    }


    // =========================
    // FIND CURRENT USER
    // =========================

    const user =
      await User.findById(
        req.user.userId
      );


    // =========================
    // USER LANGUAGE
    // =========================

    const languageMap = {
      en: "English",
      gu: "Gujarati",
      hi: "Hindi"
    };


    const selectedLanguage =
      languageMap[
        user?.preferredLanguage
      ] || "English";


    // =========================
    // GENERATE AI QUESTIONS
    // =========================

    console.log(
      `Generating ${questionCount} ${selectedLanguage} AI questions...`
    );


    const questions =
      await generateQuestions({

        examName:
          existingExam.name,

        subjectName:
          existingSubject.name,

        numberOfQuestions:
          questionCount,

        difficulty:
          selectedDifficulty,

        language:
          selectedLanguage
      });


    // =========================
    // CHECK AI RESPONSE
    // =========================

    if (
      !Array.isArray(questions) ||
      questions.length !== questionCount
    ) {
      return res.status(500).json({
        success: false,
        message:
          "AI did not generate the requested number of questions"
      });
    }


    // =========================
    // CREATE UNIQUE TEST ID
    // =========================

    const testId =
      crypto.randomUUID();


    // =========================
    // STORE TEST TEMPORARILY
    // =========================

    activeTests.set(
      testId,
      {
        userId:
          req.user.userId,

        exam:
          exam,

        subject:
          subject,

        questions:
          questions,

        createdAt:
          Date.now()
      }
    );


    // =========================
    // REMOVE CORRECT ANSWERS
    // =========================
    // Correct answers will remain
    // only in backend memory.
    const publicQuestions =
  questions.map(
    (question) => ({
      questionText:
        question.questionText,
      options:
        question.options,
      correctAnswer:
        question.correctAnswer,
      marks:
        question.marks,
      negativeMarks:
        question.negativeMarks,
      explanation:
        question.explanation
    })
  );

    // =========================
    // SEND RESPONSE
    // =========================

    return res.status(200).json({

      success:
        true,

      message:
        "AI test generated successfully",

      testId:
        testId,

      questions:
        publicQuestions,

      totalQuestions:
        publicQuestions.length

    });

  } catch (error) {

    console.error(
      "AI Test Generation Error:",
      error
    );

    return res.status(500).json({

      success:
        false,

      message:
        error.message ||
        "Unable to generate AI test"

    });
  }
};


// =========================
// EXPORT
// =========================

module.exports = {
  generateAITest,
  activeTests
};