require("dotenv").config();

const mongoose = require("mongoose");

const Exam = require("./models/Exam");
const Subject = require("./models/Subject");

const examsData = [
  {
    name: "Gujarat Police Constable",
    description:
      "Preparation for Gujarat Police Constable (Lokrakshak) recruitment examination.",
    conductingBody: "Gujarat Police Recruitment Board",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "Reasoning",
      "Quantitative Aptitude",
      "General Knowledge",
      "Gujarat GK",
      "Current Affairs",
      "Indian Constitution"
    ]
  },

  {
    name: "Gujarat PSI",
    description:
      "Preparation for Gujarat Police Sub Inspector recruitment examination.",
    conductingBody: "Gujarat Police Recruitment Board",
    eligibility: "As per official recruitment notification",
    totalMarks: 300,
    duration: 180,

    subjects: [
      "Reasoning",
      "Quantitative Aptitude",
      "General Knowledge",
      "Gujarat GK",
      "Current Affairs",
      "Indian Constitution",
      "Gujarati Language",
      "English Language"
    ]
  },

  {
    name: "Gujarat Talati",
    description:
      "Preparation for Gujarat Talati recruitment examination.",
    conductingBody: "Gujarat Panchayat Service Selection Board",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "Gujarati Language",
      "English Language",
      "Mathematics",
      "Reasoning",
      "General Knowledge",
      "Computer",
      "Current Affairs",
      "Gujarat GK"
    ]
  },

  {
    name: "Gujarat Revenue Talati",
    description:
      "Preparation for Gujarat Revenue Talati recruitment examination.",
    conductingBody: "Gujarat Subordinate Service Selection Board",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "Gujarati Language",
      "English Language",
      "Mathematics",
      "Reasoning",
      "General Knowledge",
      "Computer",
      "Current Affairs",
      "Gujarat GK"
    ]
  },

  {
    name: "Gujarat Junior Clerk",
    description:
      "Preparation for Gujarat Junior Clerk recruitment examination.",
    conductingBody: "Gujarat Subordinate Service Selection Board",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "Gujarati Language",
      "English Language",
      "Mathematics",
      "Reasoning",
      "General Knowledge",
      "Computer",
      "Current Affairs",
      "Gujarat GK"
    ]
  },

  {
    name: "Gujarat Bin Sachivalay Clerk",
    description:
      "Preparation for Gujarat Bin Sachivalay Clerk recruitment examination.",
    conductingBody: "Gujarat Subordinate Service Selection Board",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "Gujarati Language",
      "English Language",
      "Mathematics",
      "Reasoning",
      "General Knowledge",
      "Computer",
      "Current Affairs",
      "Gujarat GK"
    ]
  },

  {
    name: "Gujarat Forest Guard",
    description:
      "Preparation for Gujarat Forest Guard recruitment examination.",
    conductingBody: "Gujarat Forest Department",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "General Knowledge",
      "Gujarat GK",
      "Mathematics",
      "Reasoning",
      "General Science",
      "Current Affairs",
      "Gujarati Language"
    ]
  },

  {
    name: "Gujarat Gram Sevak",
    description:
      "Preparation for Gujarat Gram Sevak recruitment examination.",
    conductingBody: "Gujarat Panchayat Service Selection Board",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "Gujarati Language",
      "English Language",
      "Mathematics",
      "Reasoning",
      "General Knowledge",
      "Computer",
      "Current Affairs",
      "Rural Development"
    ]
  },

  {
    name: "Gujarat Head Clerk",
    description:
      "Preparation for Gujarat Head Clerk recruitment examination.",
    conductingBody: "Gujarat Subordinate Service Selection Board",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "Gujarati Language",
      "English Language",
      "General Knowledge",
      "Reasoning",
      "Computer",
      "Current Affairs",
      "Gujarat GK"
    ]
  },

  {
    name: "Gujarat Health Department Recruitment",
    description:
      "Preparation for various Gujarat Health Department recruitment examinations.",
    conductingBody: "Gujarat Health Department",
    eligibility: "As per official recruitment notification",
    totalMarks: 100,
    duration: 120,

    subjects: [
      "General Knowledge",
      "Gujarat GK",
      "Current Affairs",
      "Gujarati Language",
      "English Language",
      "Computer",
      "Professional Subject"
    ]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    // Remove previous seeded data
    // await Subject.deleteMany({});
    // await Exam.deleteMany({});

    console.log("Old exam and subject data removed");

    for (const examData of examsData) {
      // Create Exam
      const exam = await Exam.create({
        name: examData.name,
        description: examData.description,
        conductingBody: examData.conductingBody,
        eligibility: examData.eligibility,
        totalMarks: examData.totalMarks,
        duration: examData.duration,
        subjects: [],
        isActive: true
      });

      const subjectIds = [];

      // Create Subjects
      for (const subjectName of examData.subjects) {
        const subject = await Subject.create({
          name: subjectName,
          description: `${subjectName} preparation for ${examData.name}.`,
          exam: exam._id,
          isActive: true
        });

        subjectIds.push(subject._id);
      }

      // Update Exam with Subject IDs
      exam.subjects = subjectIds;
      await exam.save();

      console.log(
        `✓ ${exam.name} → ${subjectIds.length} subjects`
      );
    }

    console.log("\n================================");
    console.log("Gujarat exam data seeded successfully!");
    console.log("================================");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error);

    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();