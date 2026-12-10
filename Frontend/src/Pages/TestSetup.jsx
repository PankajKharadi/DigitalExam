import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../Services/api";
import  "../css/TestSetup.css"
function TestSetup() {
  const { examId, subjectId } = useParams();
  const navigate = useNavigate();

  const [exam, setExam] = useState(null);
  const [subject, setSubject] = useState(null);

  const [numberOfQuestions, setNumberOfQuestions] =
    useState(10);

  const [difficulty, setDifficulty] =
    useState("medium");

  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // LOAD EXAM + SUBJECT
  // =========================
  useEffect(() => {
    fetchTestDetails();
  }, [examId, subjectId]);

  const fetchTestDetails = async () => {
    try {
      setLoading(true);
      setError("");

      // Get exam
      const examResponse = await api.get("/exams");

      const selectedExam =
        examResponse.data.exams.find(
          (item) => item._id === examId
        );

      if (!selectedExam) {
        setError("Exam not found");
        return;
      }

      setExam(selectedExam);

      // Get subjects
      const subjectResponse = await api.get(
        `/subjects/exam/${examId}`
      );

      const selectedSubject =
        subjectResponse.data.subjects.find(
          (item) => item._id === subjectId
        );

      if (!selectedSubject) {
        setError("Subject not found");
        return;
      }

      setSubject(selectedSubject);

    } catch (error) {
      console.error(
        "Test Setup Error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to load test details"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // GENERATE AI TEST
  // =========================
  const handleGenerateTest = async () => {
    try {
      setGenerating(true);
      setError("");

      const response = await api.post(
        "/ai-test/generate",
        {
          exam: examId,
          subject: subjectId,
          numberOfQuestions:
            Number(numberOfQuestions),
          difficulty
        }
      );

      console.log(
        "AI Test Response:",
        response.data
      );

      if (!response.data.success) {
        setError(
          response.data.message ||
            "Unable to generate test"
        );

        setGenerating(false);
        return;
      }

      // =========================
      // GO TO PRACTICE
      // =========================

      navigate("/practice", {
        state: {
          testId: response.data.testId,
          questions:
            response.data.questions,
          examId,
          subjectId
        }
      });

    } catch (error) {
      console.error(
        "Generate AI Test Error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to generate AI test"
      );

      setGenerating(false);
    }
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="dashboard-message">
        Loading test setup...
      </div>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error && !exam) {
    return (
      <div className="dashboard-error">
        {error}
      </div>
    );
  }

  return (
    <div className="dashboard">

  
      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="dashboard-content">

        {/* Header */}

        <section className="welcome-section">

          <h1>
            Start Your Preparation
          </h1>

          <p>
            Configure your AI-generated test
            before starting.
          </p>

        </section>

        {/* =========================
            TEST INFORMATION
        ========================= */}

        <section className="exam-section">

          <div className="exam-card">

            <div className="exam-card-header">

              <div>

                <h3>
                  {subject?.name}
                </h3>

                <p className="exam-description">
                  {exam?.name}
                </p>

              </div>

              <span className="exam-status">
                AI Test
              </span>

            </div>

            <p className="exam-description">

              {subject?.description ||
                `Practice ${subject?.name} questions using AI-generated questions.`}

            </p>

          </div>

        </section>

        {/* =========================
            TEST SETTINGS
        ========================= */}

        <section className="exam-section">

          <div className="section-heading">

            <h2>
              Test Settings
            </h2>

          </div>

          <div className="exam-card">

            {/* NUMBER OF QUESTIONS */}

            <div className="test-setting">

              <label>
                Number of Questions
              </label>

              <p className="setting-description">
                Select how many questions you
                want in this test.
              </p>

              <div className="question-options">

                {[5, 10, 20, 50].map(
                  (number) => (

                    <button
                      key={number}
                      type="button"
                      className={`setting-option ${
                        Number(
                          numberOfQuestions
                        ) === number
                          ? "setting-option-active"
                          : ""
                      }`}
                      onClick={() =>
                        setNumberOfQuestions(
                          number
                        )
                      }
                    >
                      {number}
                    </button>

                  )
                )}

              </div>

            </div>

            {/* DIFFICULTY */}

            <div className="test-setting">

              <label>
                Difficulty
              </label>

              <p className="setting-description">
                Select the difficulty level of
                your questions.
              </p>

              <div className="question-options">

                {[
                  {
                    value: "easy",
                    label: "Easy"
                  },
                  {
                    value: "medium",
                    label: "Medium"
                  },
                  {
                    value: "hard",
                    label: "Hard"
                  }
                ].map((item) => (

                  <button
                    key={item.value}
                    type="button"
                    className={`setting-option ${
                      difficulty ===
                      item.value
                        ? "setting-option-active"
                        : ""
                    }`}
                    onClick={() =>
                      setDifficulty(
                        item.value
                      )
                    }
                  >
                    {item.label}
                  </button>

                ))}

              </div>

            </div>

            {/* CUSTOM NUMBER */}

            <div className="test-setting">

              <label htmlFor="customQuestions">
                Custom Questions
              </label>

              <p className="setting-description">
                Or enter your own number of
                questions.
              </p>

              <input
                id="customQuestions"
                type="number"
                min="1"
                max="100"
                value={numberOfQuestions}
                onChange={(e) => {

                  const value =
                    Number(e.target.value);

                  if (
                    value >= 1 &&
                    value <= 100
                  ) {
                    setNumberOfQuestions(
                      value
                    );
                  }

                }}
                className="question-input"
              />

            </div>

            {/* ERROR */}

            {error && (
              <div className="dashboard-error">
                {error}
              </div>
            )}

            {/* GENERATE */}

            <button
              className="start-button generate-button"
              onClick={handleGenerateTest}
              disabled={generating}
            >
              {generating
                ? "Generating AI Test..."
                : "Generate AI Test →"}
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default TestSetup;