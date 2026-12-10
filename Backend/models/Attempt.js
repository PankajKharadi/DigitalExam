const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    exam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: false
    },

    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: false
    },

    testType: {
      type: String,
      enum: ["exam", "topic"],
      default: "exam"
    },

    topic: {
      type: String,
      trim: true,
      default: null
    },

    totalQuestions: {
      type: Number,
      required: true
    },

    correctCount: {
      type: Number,
      default: 0
    },

    wrongCount: {
      type: Number,
      default: 0
    },

    skippedCount: {
      type: Number,
      default: 0
    },

    score: {
      type: Number,
      default: 0
    },

    totalMarks: {
      type: Number,
      default: 0
    },

    percentage: {
      type: Number,
      default: 0
    },

    timeTaken: {
      type: Number,
      default: 0
    },

    submittedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.model("Attempt", attemptSchema);

