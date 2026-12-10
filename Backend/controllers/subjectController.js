const Subject = require("../models/Subject");
const Exam = require("../models/Exam");

// Create Subject
const createSubject = async (req, res) => {
  try {
    console.log("SUBJECT BODY:", req.body);

    const {
      name,
      description,
      exam
    } = req.body || {};

    if (!name || !exam) {
      return res.status(400).json({
        success: false,
        message: "Subject name and exam are required"
      });
    }

    // Check exam exists
    const existingExam = await Exam.findById(exam);

    if (!existingExam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found"
      });
    }

    // Check duplicate subject in same exam
    const existingSubject = await Subject.findOne({
      name,
      exam
    });

    if (existingSubject) {
      return res.status(409).json({
        success: false,
        message: "Subject already exists for this exam"
      });
    }

    const subject = await Subject.create({
      name,
      description,
      exam
    });

    // Add subject ID to Exam
    await Exam.findByIdAndUpdate(
      exam,
      {
        $addToSet: {
          subjects: subject._id
        }
      }
    );

    res.status(201).json({
      success: true,
      message: "Subject created successfully",
      subject
    });

  } catch (error) {
    console.error("Create Subject Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// Get Subjects By Exam
const getSubjectsByExam = async (req, res) => {
  try {
    const { examId } = req.params;

    const subjects = await Subject.find({
      exam: examId,
      isActive: true
    }).sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: subjects.length,
      subjects
    });

  } catch (error) {
    console.error("Get Subjects Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


module.exports = {
  createSubject,
  getSubjectsByExam
};