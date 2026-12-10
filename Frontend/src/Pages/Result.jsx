import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state;

  if (!result) {
    return (
      <div className="dashboard-message">
        <h2>No Result Found</h2>

        <p>
          Please complete a test first to view your result.
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          className="auth-button"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="result-page">

      <div className="result-card">

        <h1>Test Result</h1>

        <p className="result-subtitle">
          Your test has been submitted successfully.
        </p>

        <div className="score-section">

          <h2>
            {result.score} / {result.totalMarks}
          </h2>

          <p>Score</p>

        </div>

        <div className="result-grid">

          <div className="result-item">
            <span>Total Questions</span>
            <strong>
              {result.totalQuestions}
            </strong>
          </div>

          <div className="result-item">
            <span>Correct</span>
            <strong>
              {result.correctCount}
            </strong>
          </div>

          <div className="result-item">
            <span>Wrong</span>
            <strong>
              {result.wrongCount}
            </strong>
          </div>

          <div className="result-item">
            <span>Skipped</span>
            <strong>
              {result.skippedCount}
            </strong>
          </div>

          <div className="result-item">
            <span>Percentage</span>
            <strong>
              {result.percentage}%
            </strong>
          </div>

          <div className="result-item">
            <span>Time Taken</span>
            <strong>
              {Math.floor(result.timeTaken / 60)}:
              {String(result.timeTaken % 60).padStart(2, "0")}
            </strong>
          </div>

        </div>

        <button
          className="auth-button"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>

    </div>
  );
}

export default Result;