
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Services/api";
import "../css/SmartStudy.css";

function SmartStudy() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] =
    useState("learn");

  // Learn Topic
  const [learnTopic, setLearnTopic] =
    useState("");

  const [learningData, setLearningData] =
    useState(null);

  const [learning, setLearning] =
    useState(false);

  // Topic Test
  const [testTopic, setTestTopic] =
    useState("");

  const [numberOfQuestions, setNumberOfQuestions] =
    useState(10);

  const [difficulty, setDifficulty] =
    useState("medium");

  const [generatingTest, setGeneratingTest] =
    useState(false);

  // =========================================
  // LEARN TOPIC
  // =========================================

  const handleLearnTopic = async (e) => {
    e.preventDefault();

    if (!learnTopic.trim()) {
      alert("Please enter a topic");
      return;
    }

    try {
      setLearning(true);
      setLearningData(null);

      const response = await api.post(
        "/smart-study/learn",
        {
          topic: learnTopic.trim()
        }
      );

      if (response.data.success) {
        setLearningData(
          response.data.topic
        );
      }

    } catch (error) {
      console.error(
        "Learn Topic Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to generate topic explanation"
      );

    } finally {
      setLearning(false);
    }
  };

  // =========================================
  // TOPIC TEST
  // =========================================

  const handleTopicTest = async (e) => {
    e.preventDefault();

    if (!testTopic.trim()) {
      alert("Please enter a topic");
      return;
    }

    try {
      setGeneratingTest(true);

      const response = await api.post(
        "/smart-study/test",
        {
          topic: testTopic.trim(),
          numberOfQuestions:
            Number(numberOfQuestions),
          difficulty
        }
      );

      if (response.data.success) {

        navigate("/practice", {
          state: {
            testId:
              response.data.testId,

            questions:
              response.data.questions,

            testType: "topic",

            topic:
              response.data.topic
          }
        });

      }

    } catch (error) {
      console.error(
        "Topic Test Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to generate topic test"
      );

    } finally {
      setGeneratingTest(false);
    }
  };

  return (

  
    <div className="smart-study-page">

      <div className="smart-study-container">

        {/* =====================================
            HEADER
        ====================================== */}

        <div className="smart-study-header">

          <div className="smart-study-icon">
            🧠
          </div>

          <div>
            <h1>
              Smart Study
            </h1>

            <p>
              Learn smarter with AI-powered
              study tools
            </p>
          </div>

        </div>

        {/* =====================================
            TABS
        ====================================== */}

        <div className="smart-study-tabs">

          <button
            type="button"
            className={
              activeTab === "learn"
                ? "smart-tab active"
                : "smart-tab"
            }
            onClick={() =>
              setActiveTab("learn")
            }
          >
            🧠 Learn Topic
          </button>

          <button
            type="button"
            className={
              activeTab === "test"
                ? "smart-tab active"
                : "smart-tab"
            }
            onClick={() =>
              setActiveTab("test")
            }
          >
            🎯 Topic Test
          </button>

        </div>

        {/* =====================================
            LEARN TOPIC
        ====================================== */}

        {activeTab === "learn" && (

          <div className="smart-study-card">

            <div className="card-heading">

              <h2>
                🧠 Learn Any Topic
              </h2>

              <p>
                Enter a topic and AI will
                explain it in an exam-oriented
                way.
              </p>

            </div>

            <form
              onSubmit={handleLearnTopic}
              className="smart-study-form"
            >

              <label>
                Enter Topic
              </label>

              <input
                type="text"
                value={learnTopic}
                onChange={(e) =>
                  setLearnTopic(
                    e.target.value
                  )
                }
                placeholder="Example: Simple Interest"
              />

              <button
                type="submit"
                className="smart-primary-button"
                disabled={learning}
              >
                {learning
                  ? "Generating..."
                  : "Learn Topic →"}
              </button>

            </form>

          </div>
        )}

        {/* =====================================
            LEARNING RESULT
        ====================================== */}

        {activeTab === "learn" &&
          learningData && (

          <div className="learning-result">

            <div className="result-section">

              <h2>
                📚 {learningData.topic}
              </h2>

              <h3>
                Introduction
              </h3>

              <p>
                {learningData.introduction}
              </p>

            </div>

            <div className="result-section">

              <h3>
                💡 Easy Concept
              </h3>

              <p>
                {learningData.concept}
              </p>

            </div>

            {learningData.importantPoints
              ?.length > 0 && (

              <div className="result-section">

                <h3>
                  📌 Important Points
                </h3>

                <ul>

                  {learningData
                    .importantPoints
                    .map(
                      (point, index) => (
                        <li key={index}>
                          {point}
                        </li>
                      )
                    )}

                </ul>

              </div>
            )}

            {learningData.examples
              ?.length > 0 && (

              <div className="result-section">

                <h3>
                  ✏️ Examples
                </h3>

                {learningData.examples.map(
                  (example, index) => (

                    <div
                      className="example-card"
                      key={index}
                    >

                      <p>
                        <strong>
                          Question:
                        </strong>{" "}
                        {example.question}
                      </p>

                      <p>
                        <strong>
                          Solution:
                        </strong>{" "}
                        {example.solution}
                      </p>

                    </div>
                  )
                )}

              </div>
            )}

            {learningData.shortcuts
              ?.length > 0 && (

              <div className="result-section shortcut-section">

                <h3>
                  ⚡ Fast Tricks / Shortcuts
                </h3>

                <ul>

                  {learningData.shortcuts.map(
                    (shortcut, index) => (
                      <li key={index}>
                        {shortcut}
                      </li>
                    )
                  )}

                </ul>

              </div>
            )}

            {learningData.examTips
              ?.length > 0 && (

              <div className="result-section">

                <h3>
                  🎯 Competitive Exam Tips
                </h3>

                <ul>

                  {learningData.examTips.map(
                    (tip, index) => (
                      <li key={index}>
                        {tip}
                      </li>
                    )
                  )}

                </ul>

              </div>
            )}

            {learningData.commonMistakes
              ?.length > 0 && (

              <div className="result-section">

                <h3>
                  ⚠️ Common Mistakes
                </h3>

                <ul>

                  {learningData.commonMistakes.map(
                    (mistake, index) => (
                      <li key={index}>
                        {mistake}
                      </li>
                    )
                  )}

                </ul>

              </div>
            )}

            {learningData.quickRevision
              ?.length > 0 && (

              <div className="result-section revision-section">

                <h3>
                  🔄 Quick Revision
                </h3>

                <ul>

                  {learningData.quickRevision.map(
                    (point, index) => (
                      <li key={index}>
                        {point}
                      </li>
                    )
                  )}

                </ul>

              </div>
            )}

          </div>
        )}

        {/* =====================================
            TOPIC TEST
        ====================================== */}

        {activeTab === "test" && (

          <div className="smart-study-card">

            <div className="card-heading">

              <h2>
                🎯 Topic Test
              </h2>

              <p>
                Generate an AI-powered test
                from any topic.
              </p>

            </div>

            <form
              onSubmit={handleTopicTest}
              className="smart-study-form"
            >

              <label>
                Enter Topic
              </label>

              <input
                type="text"
                value={testTopic}
                onChange={(e) =>
                  setTestTopic(
                    e.target.value
                  )
                }
                placeholder="Example: Indian Constitution"
              />

              <div className="form-row">

                <div className="form-group">

                  <label>
                    Number of Questions
                  </label>

                  <select
                    value={
                      numberOfQuestions
                    }
                    onChange={(e) =>
                      setNumberOfQuestions(
                        e.target.value
                      )
                    }
                  >
                    <option value={5}>
                      5 Questions
                    </option>

                    <option value={10}>
                      10 Questions
                    </option>

                    <option value={15}>
                      15 Questions
                    </option>

                    <option value={20}>
                      20 Questions
                    </option>
                  </select>

                </div>

                <div className="form-group">

                  <label>
                    Difficulty
                  </label>

                  <select
                    value={difficulty}
                    onChange={(e) =>
                      setDifficulty(
                        e.target.value
                      )
                    }
                  >

                    <option value="easy">
                      Easy
                    </option>

                    <option value="medium">
                      Medium
                    </option>

                    <option value="hard">
                      Hard
                    </option>

                  </select>

                </div>

              </div>

              <button
                type="submit"
                className="smart-primary-button"
                disabled={
                  generatingTest
                }
              >
                {generatingTest
                  ? "Generating Test..."
                  : "Generate Topic Test →"}
              </button>

            </form>

          </div>
        )}

      </div>

    </div>
  );
}

export default SmartStudy;

