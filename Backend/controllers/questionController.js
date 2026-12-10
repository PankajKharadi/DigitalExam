const Question = require("../models/Question");
const Exam = require("../models/Exam");
const Subject = require("../models/Subject");

// Create Question
const createQuestion = async (req, res) => {
  try {
    const {
      exam,
      subject,
      questionText,
      options,
      correctAnswer,
      explanation,
      marks,
      negativeMarks
    } = req.body || {};

    if (
      !exam ||
      !subject ||
      !questionText ||
      !options ||
      correctAnswer === undefined
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Exam, subject, question, options and correct answer are required"
      });
    }

    if (!Array.isArray(options) || options.length !== 4) {
      return res.status(400).json({
        success: false,
        message: "Exactly 4 options are required"
      });
    }

    if (correctAnswer < 0 || correctAnswer > 3) {
      return res.status(400).json({
        success: false,
        message: "Correct answer must be between 0 and 3"
      });
    }

    const existingExam = await Exam.findById(exam);

    if (!existingExam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found"
      });
    }

    const existingSubject = await Subject.findById(subject);

    if (!existingSubject) {
      return res.status(404).json({
        success: false,
        message: "Subject not found"
      });
    }

    if (existingSubject.exam.toString() !== exam.toString()) {
      return res.status(400).json({
        success: false,
        message: "Subject does not belong to this exam"
      });
    }

    const question = await Question.create({
      exam,
      subject,
      questionText,
      options,
      correctAnswer,
      explanation,
      marks,
      negativeMarks
    });

    res.status(201).json({
      success: true,
      message: "Question created successfully",
      question
    });

  } catch (error) {
    console.error("Create Question Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// Get Questions By Subject
const getQuestionsBySubject = async (req, res) => {
  try {
    const { subjectId } = req.params;

    const questions = await Question.find({
      subject: subjectId,
      isActive: true
    })
      .select("-correctAnswer")
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: questions.length,
      questions
    });

  } catch (error) {
    console.error("Get Questions Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// Get Questions With Answers
const getQuestionsWithAnswers = async (req, res) => {
  try {
    const { subjectId } = req.params;

    const questions = await Question.find({
      subject: subjectId,
      isActive: true
    }).sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: questions.length,
      questions
    });

  } catch (error) {
    console.error("Get Questions With Answers Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


module.exports = {
  createQuestion,
  getQuestionsBySubject,
  getQuestionsWithAnswers
};


