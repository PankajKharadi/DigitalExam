
const Attempt = require("../models/Attempt");
const User = require("../models/User");

// =========================
// GET LEADERBOARD
// =========================

const getLeaderboard = async (req, res) => {
  try {
    const {
      scope = "India",
      period = "weekly"
    } = req.query;

    // =========================
    // VALIDATE SCOPE
    // =========================

    const validScopes = ["India", "State"];

    if (!validScopes.includes(scope)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ranking scope"
      });
    }

    // =========================
    // VALIDATE PERIOD
    // =========================

    const validPeriods = [
      "weekly",
      "monthly",
      "all"
    ];

    if (!validPeriods.includes(period)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ranking period"
      });
    }

    // =========================
    // CURRENT USER
    // =========================

    const currentUser = await User.findById(
      req.user.userId
    ).select("_id name state");

    if (!currentUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // =========================
    // DATE FILTER
    // =========================

    const now = new Date();

    let startDate = null;

    if (period === "weekly") {
      startDate = new Date(now);
      startDate.setDate(
        startDate.getDate() - 7
      );
    }

    if (period === "monthly") {
      startDate = new Date(now);
      startDate.setDate(
        startDate.getDate() - 30
      );
    }

    // =========================
    // USER FILTER
    // =========================

    const userFilter = {};

    // State ranking
    if (scope === "State") {
      userFilter.state = currentUser.state;
    }

    // =========================
    // GET ALL USERS
    // =========================

    const users = await User.find(userFilter)
      .select("_id name state")
      .sort({
        name: 1
      });

    if (users.length === 0) {
      return res.status(200).json({
        success: true,

        filters: {
          scope,
          period
        },

        yourRank: {
          rank: null,
          userId: currentUser._id,
          name: currentUser.name,
          state: currentUser.state,
          xp: 0,
          tests: 0,
          accuracy: 0,
          score: 0
        },

        leaderboard: []
      });
    }

    // =========================
    // USER IDS
    // =========================

    const userIds = users.map(
      (user) => user._id
    );

    // =========================
    // ATTEMPT FILTER
    // =========================

    const attemptFilter = {
      user: {
        $in: userIds
      }
    };

    // =========================
    // PERIOD FILTER
    // =========================

    if (startDate) {
      attemptFilter.submittedAt = {
        $gte: startDate
      };
    }

    // =========================
    // GET ATTEMPTS
    // =========================

    const attempts = await Attempt.find(
      attemptFilter
    ).select(
      "user correctCount totalQuestions score totalMarks percentage submittedAt"
    );

    // =========================
    // CREATE STATS FOR EVERY USER
    // =========================
    
    // Important:
    // Yaha hum pehle ALL users ko add kar rahe hain.
    // Isliye jis user ne test nahi diya,
    // woh bhi leaderboard me dikhega.

    const userStats = {};

    users.forEach((user) => {
      const userId = String(user._id);

      userStats[userId] = {
        userId: user._id,
        name: user.name,
        state: user.state,

        xp: 0,
        tests: 0,
        correct: 0,
        questions: 0,
        score: 0,
        totalMarks: 0
      };
    });

    // =========================
    // CALCULATE ATTEMPT DATA
    // =========================

    attempts.forEach((attempt) => {
      if (!attempt.user) {
        return;
      }

      const userId =
        String(attempt.user);

      const stats =
        userStats[userId];

      if (!stats) {
        return;
      }

      // =========================
      // XP
      // =========================

      const correctXP =
        Number(
          attempt.correctCount || 0
        ) * 10;

      const testXP = 20;

      const percentage =
        Number(
          attempt.percentage || 0
        );

      let accuracyBonus = 0;

      if (percentage >= 90) {
        accuracyBonus = 50;
      } else if (percentage >= 80) {
        accuracyBonus = 25;
      }

      const attemptXP =
        correctXP +
        testXP +
        accuracyBonus;

      stats.xp += attemptXP;

      // =========================
      // TEST COUNT
      // =========================

      stats.tests += 1;

      // =========================
      // CORRECT
      // =========================

      stats.correct +=
        Number(
          attempt.correctCount || 0
        );

      // =========================
      // QUESTIONS
      // =========================

      stats.questions +=
        Number(
          attempt.totalQuestions || 0
        );

      // =========================
      // SCORE
      // =========================

      stats.score +=
        Number(
          attempt.score || 0
        );

      // =========================
      // TOTAL MARKS
      // =========================

      stats.totalMarks +=
        Number(
          attempt.totalMarks || 0
        );
    });

    // =========================
    // FINAL LEADERBOARD DATA
    // =========================

    let leaderboard =
      Object.values(userStats).map(
        (user) => {

          const accuracy =
            user.questions > 0
              ? Number(
                  (
                    (user.correct /
                      user.questions) *
                    100
                  ).toFixed(2)
                )
              : 0;

          return {
            userId: user.userId,
            name: user.name,
            state: user.state,

            xp: user.xp,

            tests: user.tests,

            accuracy,

            score: Number(
              user.score.toFixed(2)
            )
          };
        }
      );

    // =========================
    // SORT
    // =========================

    leaderboard.sort(
      (a, b) => {

        // 1. XP
        if (b.xp !== a.xp) {
          return b.xp - a.xp;
        }

        // 2. Accuracy
        if (
          b.accuracy !==
          a.accuracy
        ) {
          return (
            b.accuracy -
            a.accuracy
          );
        }

        // 3. Tests
        if (b.tests !== a.tests) {
          return (
            b.tests -
            a.tests
          );
        }

        // 4. Name
        return a.name.localeCompare(
          b.name
        );
      }
    );

    // =========================
    // ADD RANK
    // =========================

    leaderboard =
      leaderboard.map(
        (user, index) => ({
          rank: index + 1,
          ...user
        })
      );

    // =========================
    // CURRENT USER
    // =========================

    const currentUserRank =
      leaderboard.find(
        (user) =>
          String(user.userId) ===
          String(currentUser._id)
      );

    // =========================
    // RESPONSE
    // =========================

    return res.status(200).json({
      success: true,

      filters: {
        scope,
        period
      },

      yourRank:
        currentUserRank || {
          rank: null,
          userId: currentUser._id,
          name: currentUser.name,
          state: currentUser.state,
          xp: 0,
          tests: 0,
          accuracy: 0,
          score: 0
        },

      leaderboard
    });

  } catch (error) {

    console.error(
      "Leaderboard Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to fetch leaderboard"
    });
  }
};

module.exports = {
  getLeaderboard
};

