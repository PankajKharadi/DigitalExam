
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ==========================
// REGISTER
// ==========================
const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      mobile,
      dateOfBirth,
      state,
      education,
      preferredLanguage
    } = req.body;

    // ==========================
    // CHECK ALL REQUIRED FIELDS
    // ==========================
    const missingFields = [];

    if (!name || !name.trim()) {
      missingFields.push("Name");
    }

    if (!email || !email.trim()) {
      missingFields.push("Email");
    }

    if (!password) {
      missingFields.push("Password");
    }

    if (!mobile || !mobile.trim()) {
      missingFields.push("Mobile number");
    }

    if (!dateOfBirth) {
      missingFields.push("Date of birth");
    }

    if (!state || !state.trim()) {
      missingFields.push("State");
    }

    if (!education || !education.trim()) {
      missingFields.push("Education");
    }

    if (!preferredLanguage) {
      missingFields.push("Preferred language");
    }

    // If any field is missing
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Please fill the following fields: ${missingFields.join(", ")}`
      });
    }

    // ==========================
    // EMAIL VALIDATION
    // ==========================
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address"
      });
    }

    // ==========================
    // PASSWORD VALIDATION
    // ==========================
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters and contain uppercase, lowercase, number and special character"
      });
    }

    // ==========================
    // MOBILE VALIDATION
    // ==========================
    if (!/^[0-9]{10}$/.test(mobile.trim())) {
      return res.status(400).json({
        success: false,
        message: "Mobile number must contain exactly 10 digits"
      });
    }

    // ==========================
    // CHECK EXISTING USER
    // ==========================
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email"
      });
    }

    // ==========================
    // HASH PASSWORD
    // ==========================
    const hashedPassword = await bcrypt.hash(password, 10);

    // ==========================
    // CREATE USER
    // ==========================
    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      mobile: mobile.trim(),
      dateOfBirth,
      state: state.trim(),
      education: education.trim(),
      preferredLanguage
    });

    // ==========================
    // SUCCESS RESPONSE
    // ==========================
    res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Register Error:", error);

    // ==========================
    // MONGOOSE VALIDATION ERROR
    // ==========================
    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0];

      return res.status(400).json({
        success: false,
        message: firstError.message
      });
    }

    // ==========================
    // DUPLICATE EMAIL
    // ==========================
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email"
      });
    }

    // ==========================
    // SERVER ERROR
    // ==========================
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};


// ==========================
// LOGIN
// ==========================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ==========================
    // REQUIRED FIELDS
    // ==========================
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    // ==========================
    // FIND USER
    // ==========================
    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // ==========================
    // CHECK PASSWORD
    // ==========================
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // ==========================
    // CREATE JWT
    // ==========================
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    // ==========================
    // LOGIN SUCCESS
    // ==========================
    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Login Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// Profile update feature

// ==========================
// UPDATE PROFILE
// ==========================
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const {
      name,
      mobile,
      dateOfBirth,
      state,
      education,
      preferredLanguage
    } = req.body;

    // ==========================
    // CHECK REQUIRED FIELDS
    // ==========================
    const missingFields = [];

    if (!name || !name.trim()) {
      missingFields.push("Name");
    }

    if (!mobile || !mobile.trim()) {
      missingFields.push("Mobile number");
    }

    if (!dateOfBirth) {
      missingFields.push("Date of birth");
    }

    if (!state || !state.trim()) {
      missingFields.push("State");
    }

    if (!education || !education.trim()) {
      missingFields.push("Education");
    }

    if (!preferredLanguage) {
      missingFields.push("Preferred language");
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Please fill the following fields: ${missingFields.join(", ")}`
      });
    }

    // ==========================
    // MOBILE VALIDATION
    // ==========================
    if (!/^[0-9]{10}$/.test(mobile.trim())) {
      return res.status(400).json({
        success: false,
        message: "Mobile number must contain exactly 10 digits"
      });
    }

    // ==========================
    // FIND USER
    // ==========================
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // ==========================
    // UPDATE USER
    // ==========================
    user.name = name.trim();
    user.mobile = mobile.trim();
    user.dateOfBirth = dateOfBirth;
    user.state = state.trim();
    user.education = education.trim();
    user.preferredLanguage = preferredLanguage;

    await user.save();

    // ==========================
    // SUCCESS RESPONSE
    // ==========================
    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        dateOfBirth: user.dateOfBirth,
        state: user.state,
        education: user.education,
        preferredLanguage: user.preferredLanguage,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Update Profile Error:", error);

    // Mongoose validation error
    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0];

      return res.status(400).json({
        success: false,
        message: firstError.message
      });
    }

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};




// ==========================
// EXPORT
// ==========================
module.exports = {
  register,
  login,
  updateProfile
};

