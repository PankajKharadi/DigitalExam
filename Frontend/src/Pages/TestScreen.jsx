
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../Services/api";
import "../css/TestScreen.css";

function TestScreen() {
  const location = useLocation();
  const navigate = useNavigate();

  /*
    Expected navigation state:

    {
      testType: "ai" OR "topic",
      testId: "...",
      questions: [...],
      topic: "...",
      duration: 15
    }

    For AI Test:
    testType = "ai"

    For Topic Test:
    testType = "topic"
  */

  const testData = location.state || {};

  const questions = testData.questions || [];

  const testType =
    testData.testType || "topic";

  const testId =
    testData.testId;

  const duration =
    Number(testData.duration) || 15;

  const totalTime =
    duration * 60;

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [answers, setAnswers] =
    useState([]);

  const [selectedAnswers, setSelectedAnswers] =
    useState({});

  const [feedback, setFeedback] =
    useState({});

  const [timeLeft, setTimeLeft] =
    useState(totalTime);

  const [submitting, setSubmitting] =
    useState(false);

  const [submitted, setSubmitted] =
    useState(false);


  // ==========================================
  // NO TEST DATA
  // ==========================================

  useEffect(() => {
    if (!questions.length || !testId) {
      navigate("/dashboard");
    }
  }, [questions.length, testId, navigate]);


  // ==========================================
  // TIMER
  // ==========================================

  useEffect(() => {
    if (submitted) {
      return;
    }

    if (timeLeft <= 0) {
      handleSubmit(true);
      return;
    }

    const timer =
      setInterval(() => {
        setTimeLeft((previous) => {
          if (previous <= 1) {
            clearInterval(timer);
            return 0;
          }

          return previous - 1;
        });
      }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft, submitted]);


  // ==========================================
  // FORMAT TIMER
  // ==========================================

  const formatTime = (seconds) => {
    const minutes =
      Math.floor(seconds / 60);

    const remainingSeconds =
      seconds % 60;

    return `${String(minutes).padStart(
      2,
      "0"
    )}:${String(remainingSeconds).padStart(
      2,
      "0"
    )}`;
  };


  // ==========================================
  // CURRENT QUESTION
  // ==========================================

  const question =
    questions[currentQuestion];


  // ==========================================
  // OPTION CLICK
  // ==========================================

  const handleOptionClick = (optionIndex) => {

    // Already answered
    if (
      selectedAnswers[currentQuestion] !==
      undefined
    ) {
      return;
    }

    const selected =
      Number(optionIndex);

    const correct =
      Number(question.correctAnswer);

    const isCorrect =
      selected === correct;

    // Save selected answer
    setSelectedAnswers(
      (previous) => ({
        ...previous,
        [currentQuestion]: selected
      })
    );

    // Save feedback
    setFeedback(
      (previous) => ({
        ...previous,
        [currentQuestion]: {
          selected,
          correct,
          isCorrect
        }
      })
    );

    // Save answer for backend
    setAnswers(
      (previous) => [
        ...previous,
        {
          questionIndex:
            currentQuestion,

          selectedAnswer:
            selected
        }
      ]
    );
  };


  // ==========================================
  // NEXT QUESTION
  // ==========================================

  const handleNext = () => {

    if (
      currentQuestion <
      questions.length - 1
    ) {
      setCurrentQuestion(
        (previous) =>
          previous + 1
      );
    }
  };


  // ==========================================
  // PREVIOUS QUESTION
  // ==========================================

  const handlePrevious = () => {

    if (currentQuestion > 0) {
      setCurrentQuestion(
        (previous) =>
          previous - 1
      );
    }
  };


  // ==========================================
  // QUESTION PALETTE
  // ==========================================

  const goToQuestion = (index) => {
    setCurrentQuestion(index);
  };


  // ==========================================
  // SUBMIT TEST
  // ==========================================

  const handleSubmit = async (
    automatic = false
  ) => {

    if (submitting || submitted) {
      return;
    }

    setSubmitting(true);

    try {

      const startedTime =
        totalTime - timeLeft;

      const timeTaken =
        Math.max(
          0,
          startedTime
        );

      const endpoint =
        testType === "topic"
          ? "/smart-study/test/submit"
          : "/attempts/submit";


      const response =
        await api.post(
          endpoint,
          {
            testId,
            answers,
            timeTaken
          }
        );

      setSubmitted(true);

      navigate("/result", {
        state: {
          result:
            response.data.result,

          testType,

          automatic
        }
      });

    } catch (error) {

      console.error(
        "Submit Test Error:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Unable to submit test"
      );

      setSubmitting(false);
    }
  };


  // ==========================================
  // EXIT TEST
  // ==========================================

  const handleExit = () => {

    const confirmExit =
      window.confirm(
        "Are you sure you want to exit the test?"
      );

    if (confirmExit) {
      navigate("/dashboard");
    }
  };


  // ==========================================
  // NO QUESTION
  // ==========================================

  if (!question) {
    return null;
  }


  const currentFeedback =
    feedback[currentQuestion];

  const selectedOption =
    selectedAnswers[currentQuestion];


  return (
    <div className="test-screen">

      {/* ================= HEADER ================= */}

      <div className="test-header">

        <div>
          <h2>
            {testType === "topic"
              ? testData.topic ||
                "Topic Test"
              : "AI Test"}
          </h2>

          <span>
            Question{" "}
            {currentQuestion + 1}
            {" "}of{" "}
            {questions.length}
          </span>
        </div>


        <div
          className={`test-timer ${
            timeLeft <= 60
              ? "timer-warning"
              : ""
          }`}
        >
          ⏱ {formatTime(timeLeft)}
        </div>

      </div>


      {/* ================= PROGRESS ================= */}

      <div className="test-progress">

        <div
          className="test-progress-bar"
          style={{
            width: `${
              ((currentQuestion + 1) /
                questions.length) *
              100
            }%`
          }}
        />

      </div>


      {/* ================= QUESTION PALETTE ================= */}

      <div className="question-palette">

        {questions.map(
          (_, index) => {

            const answered =
              selectedAnswers[index] !==
              undefined;

            const active =
              currentQuestion === index;

            return (
              <button
                key={index}
                className={`
                  palette-button
                  ${active ? "active" : ""}
                  ${answered ? "answered" : ""}
                `}
                onClick={() =>
                  goToQuestion(index)
                }
              >
                {index + 1}
              </button>
            );
          }
        )}

      </div>


      {/* ================= QUESTION CARD ================= */}

      <div className="question-card">

        <div className="question-number">
          Question {currentQuestion + 1}
        </div>


        <h3 className="question-text">
          {question.questionText}
        </h3>


        {/* ================= OPTIONS ================= */}

        <div className="options-list">

          {question.options.map(
            (option, index) => {

              const isSelected =
                selectedOption === index;

              const isCorrect =
                currentFeedback?.correct ===
                index;

              let optionClass =
                "test-option";

              if (
                currentFeedback
              ) {

                if (isCorrect) {
                  optionClass +=
                    " correct";
                }

                if (
                  isSelected &&
                  !currentFeedback.isCorrect
                ) {
                  optionClass +=
                    " wrong";
                }
              }

              return (
                <button
                  key={index}
                  className={
                    optionClass
                  }
                  onClick={() =>
                    handleOptionClick(
                      index
                    )
                  }
                  disabled={
                    selectedOption !==
                    undefined
                  }
                >

                  <span className="option-number">
                    {String.fromCharCode(
                      65 + index
                    )}
                  </span>

                  <span>
                    {option}
                  </span>

                  {currentFeedback &&
                    isCorrect && (
                      <span className="option-result">
                        ✓
                      </span>
                    )}

                  {currentFeedback &&
                    isSelected &&
                    !currentFeedback.isCorrect && (
                      <span className="option-result">
                        ✕
                      </span>
                    )}

                </button>
              );
            }
          )}

        </div>


        {/* ================= FEEDBACK ================= */}

        {currentFeedback && (

          <div
            className={`answer-feedback ${
              currentFeedback.isCorrect
                ? "feedback-correct"
                : "feedback-wrong"
            }`}
          >

            <div className="feedback-title">

              {currentFeedback.isCorrect
                ? "✓ Correct Answer!"
                : "✕ Wrong Answer"}

            </div>


            {!currentFeedback.isCorrect && (
              <div className="correct-answer">

                Correct Answer:{" "}
                <strong>
                  {
                    question.options[
                      currentFeedback.correct
                    ]
                  }
                </strong>

              </div>
            )}


            {question.explanation && (
              <div className="explanation">

                <strong>
                  💡 Explanation:
                </strong>

                <p>
                  {question.explanation}
                </p>

              </div>
            )}

          </div>

        )}


        {/* ================= ACTIONS ================= */}

        <div className="test-actions">

          <button
            className="previous-button"
            onClick={handlePrevious}
            disabled={
              currentQuestion === 0
            }
          >
            ← Previous
          </button>


          {currentQuestion <
          questions.length - 1 ? (

            <button
              className="next-button"
              onClick={handleNext}
              disabled={
                selectedOption ===
                undefined
              }
            >
              Next →
            </button>

          ) : (

            <button
              className="submit-button"
              onClick={() =>
                handleSubmit(false)
              }
              disabled={
                submitting
              }
            >
              {submitting
                ? "Submitting..."
                : "Submit Test"}
            </button>

          )}

        </div>

      </div>


      {/* ================= BOTTOM ACTION ================= */}

      <div className="test-footer-actions">

        <button
          className="exit-test-button"
          onClick={handleExit}
        >
          Exit Test
        </button>

      </div>

    </div>
  );
}

export default TestScreen;

