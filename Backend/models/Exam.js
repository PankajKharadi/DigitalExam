const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    conductingBody: {
      type: String,
      trim: true
    },

    eligibility: {
      type: String,
      trim: true
    },

    totalMarks: {
      type: Number,
      default: 100
    },

    duration: {
      type: Number,
      default: 60
    },

    subjects: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subject"
      }
    ],

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Exam", examSchema);