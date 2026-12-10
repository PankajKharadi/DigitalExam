import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../Services/api";
import "../css/Practice.css";

function Practice() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    testId,
    questions = [],
    testType = "ai",
    topic = ""
  } = location.state || {};

  const [currentIndex, setCurrentIndex] = useState(0);

  const [selectedAnswers, setSelectedAnswers] =
    useState({});

  const [timeLeft, setTimeLeft] = useState(
    questions.length * 60
  );

  const [submitting, setSubmitting] =
    useState(false);

  const [autoSubmitting, setAutoSubmitting] =
    useState(false);

  // ==========================================
  // CHECK TEST
  // ==========================================

  useEffect(() => {
    if (!testId || !questions.length) {
      navigate("/dashboard");
    }
  }, [
    testId,
    questions.length,
    navigate
  ]);

  // ==========================================
  // TIMER
  // ==========================================

  useEffect(() => {
    if (!questions.length || submitting) {
      return;
    }

    if (timeLeft <= 0) {
      setAutoSubmitting(true);
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(
        (previousTime) =>
          previousTime - 1
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [
    timeLeft,
    questions.length,
    submitting
  ]);

  // ==========================================
  // NO QUESTIONS
  // ==========================================

  if (!questions.length) {
    return (
      <div className="dashboard-message">
        No test found.
      </div>
    );
  }

  const currentQuestion =
    questions[currentIndex];

  const selectedAnswer =
    selectedAnswers[currentIndex];

  const hasAnswered =
    selectedAnswer !== undefined;

  const isCorrect =
    hasAnswered &&
    Number(selectedAnswer) ===
      Number(currentQuestion.correctAnswer);

  // ==========================================
  // OPTION CLICK
  // ==========================================

  const handleOptionClick = (optionIndex) => {
    // Answer already selected
    if (hasAnswered || submitting) {
      return;
    }

    setSelectedAnswers(
      (previousAnswers) => ({
        ...previousAnswers,
        [currentIndex]: optionIndex
      })
    );
  };

  // ==========================================
  // NEXT
  // ==========================================

  const handleNext = () => {
    if (
      currentIndex <
      questions.length - 1
    ) {
      setCurrentIndex(
        (previousIndex) =>
          previousIndex + 1
      );
    }
  };

  // ==========================================
  // PREVIOUS
  // ==========================================

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(
        (previousIndex) =>
          previousIndex - 1
      );
    }
  };

  // ==========================================
  // SUBMIT TEST
  // ==========================================

  const handleSubmit = async () => {
    if (submitting) {
      return;
    }

    try {
      setSubmitting(true);

      const answers = questions.map(
        (question, index) => ({
          questionIndex: index,

          selectedAnswer:
            selectedAnswers[index] !== undefined
              ? selectedAnswers[index]
              : null
        })
      );

      const totalTime =
        questions.length * 60;

      const timeTaken =
        totalTime - timeLeft;

      let response;

      // ========================================
      // TOPIC TEST
      // ========================================

      if (testType === "topic") {
        response = await api.post(
          "/smart-study/test/submit",
          {
            testId,
            answers,
            timeTaken
          }
        );
      }

      // ========================================
      // AI TEST
      // ========================================

      else {
        response = await api.post(
          "/attempts/submit",
          {
            testId,
            answers,
            timeTaken
          }
        );
      }

      if (response.data.success) {
        navigate("/result", {
          state: response.data.result
        });
      }

    } catch (error) {
      console.error(
        "Submit Test Error:",
        error
      );

      setSubmitting(false);
      setAutoSubmitting(false);

      alert(
        error.response?.data?.message ||
          "Unable to submit test"
      );
    }
  };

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
    )}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // ==========================================
  // TIMER WARNING
  // ==========================================

  const timerClass =
    timeLeft <= 30
      ? "timer timer-danger"
      : "timer";

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="practice-page">

      <div className="practice-container">

        {/* =====================================
            HEADER
        ====================================== */}

        <div className="practice-header">

          <div>

            <p className="question-counter">
              Question{" "}
              {currentIndex + 1} of{" "}
              {questions.length}
            </p>

            <h1>
              {testType === "topic"
                ? "Topic Test"
                : "AI Practice Test"}
            </h1>

            {testType === "topic" &&
              topic && (
                <p className="test-topic">
                  Topic: {topic}
                </p>
              )}

          </div>

          <div className={timerClass}>
            ⏱ {formatTime(timeLeft)}
          </div>

        </div>

        {/* =====================================
            AUTO SUBMIT MESSAGE
        ====================================== */}

        {autoSubmitting && (
          <div className="auto-submit-message">
            ⏰ Time is over. Submitting your test...
          </div>
        )}

        {/* =====================================
            QUESTION CARD
        ====================================== */}

        <div className="question-card">

          <div className="question-top">

            <span>
              Question{" "}
              {currentIndex + 1}
            </span>

            <span>
              {currentQuestion.marks || 1} Mark
            </span>

          </div>

          {/* QUESTION */}

          <h2 className="question-text">

            {currentQuestion.questionText ||
              currentQuestion.question ||
              "Question not available"}

          </h2>

          {/* ===================================
              OPTIONS
          ==================================== */}

          <div className="options-container">

            {currentQuestion.options?.map(
              (option, index) => {

                let optionClass =
                  "practice-option";

                if (hasAnswered) {

                  // Correct option
                  if (
                    index ===
                    Number(
                      currentQuestion.correctAnswer
                    )
                  ) {
                    optionClass +=
                      " option-correct";
                  }

                  // User selected wrong option
                  if (
                    index === selectedAnswer &&
                    !isCorrect
                  ) {
                    optionClass +=
                      " option-wrong";
                  }
                }

                return (
                  <button
                    key={index}
                    type="button"
                    className={optionClass}
                    onClick={() =>
                      handleOptionClick(index)
                    }
                    disabled={
                      hasAnswered ||
                      submitting
                    }
                  >

                    <span className="option-letter">
                      {String.fromCharCode(
                        65 + index
                      )}
                    </span>

                    <span className="option-text">
                      {option}
                    </span>

                    {/* USER SELECTED */}

                    {hasAnswered &&
                      index ===
                        selectedAnswer && (
                        <span className="answer-status">

                          {isCorrect
                            ? "✓ Correct"
                            : "✕ Wrong"}

                        </span>
                      )}

                    {/* CORRECT ANSWER */}

                    {hasAnswered &&
                      index ===
                        Number(
                          currentQuestion.correctAnswer
                        ) &&
                      !isCorrect && (
                        <span className="answer-status">

                          ✓ Correct Answer

                        </span>
                      )}

                  </button>
                );
              }
            )}

          </div>

          {/* ===================================
              CORRECT FEEDBACK
          ==================================== */}

          {hasAnswered &&
            isCorrect && (

            <div className="correct-message">

              <h3>
                ✅ Correct Answer
              </h3>

              <p>
                Your selected option is correct.
              </p>

              {currentQuestion.explanation && (
                <p>
                  <strong>
                    Explanation:
                  </strong>{" "}
                  {currentQuestion.explanation}
                </p>
              )}

            </div>
          )}

          {/* ===================================
              WRONG FEEDBACK
          ==================================== */}

          {hasAnswered &&
            !isCorrect && (

            <div className="wrong-explanation">

              <h3>
                ❌ Wrong Answer
              </h3>

              <p>

                <strong>
                  Correct Answer:
                </strong>{" "}

                {
                  currentQuestion.options[
                    Number(
                      currentQuestion.correctAnswer
                    )
                  ]
                }

              </p>

              <p>

                <strong>
                  Explanation:
                </strong>{" "}

                {currentQuestion.explanation ||
                  "This option is incorrect."}

              </p>

            </div>
          )}

          {/* ===================================
              NAVIGATION
          ==================================== */}

          <div className="practice-navigation">

            {/* PREVIOUS */}

            <button
              type="button"
              onClick={handlePrevious}
              disabled={
                currentIndex === 0 ||
                submitting
              }
              className="navigation-button"
            >
              ← Previous
            </button>

            {/* NEXT */}

            {currentIndex <
            questions.length - 1 ? (

              <button
                type="button"
                onClick={handleNext}
                disabled={
                  !hasAnswered ||
                  submitting
                }
                className="navigation-button next-button"
              >
                Next →
              </button>

            ) : (

              /* SUBMIT */

              <button
                type="button"
                onClick={handleSubmit}
                disabled={
                  submitting ||
                  !hasAnswered
                }
                className="navigation-button submit-button"
              >

                {submitting
                  ? "Submitting..."
                  : "Submit Test"}

              </button>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Practice;

