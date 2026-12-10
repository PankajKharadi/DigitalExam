const Exam = require("../models/Exam");

// Create Exam
const createExam = async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);
    const {
        name,
        description,
        conductingBody,
        eligibility,
        totalMarks,
        duration
      } = req.body || {};

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Exam name is required"
      });
    }

    const existingExam = await Exam.findOne({ name });

    if (existingExam) {
      return res.status(409).json({
        success: false,
        message: "Exam already exists"
      });
    }

    const exam = await Exam.create({
      name,
      description,
      conductingBody,
      eligibility,
      totalMarks,
      duration
    });

    res.status(201).json({
      success: true,
      message: "Exam created successfully",
      exam
    });

  } catch (error) {
    console.error("Create Exam Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// Get All Exams
const getExams = async (req, res) => {
  try {
    const exams = await Exam.find({
      isActive: true
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: exams.length,
      exams
    });

  } catch (error) {
    console.error("Get Exams Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


module.exports = {
  createExam,
  getExams
};