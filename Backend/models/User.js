
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // ==========================
    // NAME
    // ==========================
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },

    // ==========================
    // EMAIL
    // ==========================
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address"
      ]
    },

    // ==========================
    // PASSWORD
    // ==========================
    password: {
      type: String,
      required: [true, "Password is required"]
    },

    // ==========================
    // MOBILE
    // ==========================
    mobile: {
      type: String,
      required: [true, "Mobile number is required"],
      trim: true,
      match: [
        /^[0-9]{10}$/,
        "Mobile number must contain exactly 10 digits"
      ]
    },

    // ==========================
    // DATE OF BIRTH
    // ==========================
    dateOfBirth: {
      type: Date,
      required: [true, "Date of birth is required"]
    },

    // ==========================
    // STATE
    // ==========================
    state: {
      type: String,
      required: [true, "State is required"],
      trim: true
    },

    // ==========================
    // EDUCATION
    // ==========================
    education: {
      type: String,
      required: [true, "Education is required"],
      trim: true
    },

    // ==========================
    // TARGET EXAMS
    // ==========================
    targetExams: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exam"
      }
    ],

    // ==========================
    // PREFERRED LANGUAGE
    // ==========================
    preferredLanguage: {
      type: String,
      required: [true, "Preferred language is required"],
      enum: ["en", "gu", "hi"]
    },

    // ==========================
    // ROLE
    // ==========================
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);

