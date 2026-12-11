// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// require("dotenv").config();

// const connectDB = require("./config/db");

// const authRoutes = require("./routes/authRoutes");
// const examRoutes = require("./routes/examRoutes");
// const subjectRoutes = require("./routes/subjectRoutes");
// const questionRoutes = require("./routes/questionRoutes");
// const attemptRoutes = require("./routes/attemptRoutes");
// const aiTestRoutes = require("./routes/aiTestRoutes");
// const rankingRoutes = require("./routes/rankingRoutes");
// const smartStudyRoutes = require("./routes/smartStudyRoutes");

// dotenv.config();

// const app = express();

// // Database
// connectDB();

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/exams", examRoutes);
// app.use("/api/subjects", subjectRoutes);
// app.use("/api/questions", questionRoutes);
// app.use("/api/attempts", attemptRoutes);
// app.use("/api/ai-test", aiTestRoutes);
// app.use("/api/ranking", rankingRoutes);
// app.use( "/api/smart-study", smartStudyRoutes );




// // Home route
// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "GovExam Prep Backend is Running"
//   });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });


const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const examRoutes = require("./routes/examRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const questionRoutes = require("./routes/questionRoutes");
const attemptRoutes = require("./routes/attemptRoutes");
const aiTestRoutes = require("./routes/aiTestRoutes");
const rankingRoutes = require("./routes/rankingRoutes");
const smartStudyRoutes = require("./routes/smartStudyRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/attempts", attemptRoutes);
app.use("/api/ai-test", aiTestRoutes);
app.use("/api/ranking", rankingRoutes);
app.use("/api/smart-study", smartStudyRoutes);

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DigitalExam Backend is Running"
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
