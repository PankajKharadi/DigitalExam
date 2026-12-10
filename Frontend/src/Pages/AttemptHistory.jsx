import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Services/api";
import "../css/AttemptHistory.css";

const AttemptHistory = () => {
  const navigate = useNavigate();

  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAttempts();
  }, []);

  const fetchAttempts = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "/attempts/my-attempts"
      );

      console.log(
        "Attempt History Response:",
        response.data
      );

      setAttempts(
        response.data.attempts || []
      );

    } catch (error) {
      console.error(
        "Fetch Attempts Error:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Unable to load attempt history"
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString(
      "en-IN",
      {
        dateStyle: "medium",
        timeStyle: "short"
      }
    );
  };

  const formatTime = (seconds) => {
    const totalSeconds =
      Number(seconds) || 0;

    const minutes = Math.floor(
      totalSeconds / 60
    );

    const remainingSeconds =
      totalSeconds % 60;

    return `${minutes}m ${remainingSeconds}s`;
  };

  return (
    <div className="attempt-history-page">

      <div className="history-header">

        <div>
          <h1>Attempt History</h1>

          <p>
            View your previous test attempts
            and performance.
          </p>
        </div>

      </div>

      {loading && (
        <div className="history-message">
          Loading attempt history...
        </div>
      )}

      {!loading && error && (
        <div className="history-error">
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        attempts.length === 0 && (
          <div className="empty-history">

            <div className="empty-icon">
              📝
            </div>

            <h2>
              No Attempts Yet
            </h2>

            <p>
              Complete your first test to
              see your result history here.
            </p>

            <button
              onClick={() =>
                navigate("/dashboard")
              }
            >
              Start a Test
            </button>

          </div>
        )}

      {!loading &&
        !error &&
        attempts.length > 0 && (

          <div className="attempt-list">

            {attempts.map((attempt) => (

              <div
                className="attempt-card"
                key={attempt._id}
              >

                <div className="attempt-top">

                  <div>
                    <h2>
                      {attempt.exam?.name ||
                        "Unknown Exam"}
                    </h2>

                    <p className="subject-name">
                      {attempt.subject?.name ||
                        "Unknown Subject"}
                    </p>
                  </div>

                  <div className="score-box">
                    <strong>
                      {attempt.percentage}%
                    </strong>

                    <span>
                      Score
                    </span>
                  </div>

                </div>

                <div className="attempt-stats">

                  <div className="stat">
                    <span>
                      Questions
                    </span>

                    <strong>
                      {attempt.totalQuestions}
                    </strong>
                  </div>

                  <div className="stat correct">
                    <span>
                      Correct
                    </span>

                    <strong>
                      {attempt.correctCount}
                    </strong>
                  </div>

                  <div className="stat wrong">
                    <span>
                      Wrong
                    </span>

                    <strong>
                      {attempt.wrongCount}
                    </strong>
                  </div>

                  <div className="stat skipped">
                    <span>
                      Skipped
                    </span>

                    <strong>
                      {attempt.skippedCount}
                    </strong>
                  </div>

                  <div className="stat">
                    <span>
                      Marks
                    </span>

                    <strong>
                      {attempt.score} /{" "}
                      {attempt.totalMarks}
                    </strong>
                  </div>

                  <div className="stat">
                    <span>
                      Time
                    </span>

                    <strong>
                      {formatTime(
                        attempt.timeTaken
                      )}
                    </strong>
                  </div>

                </div>

                <div className="attempt-bottom">

                  <span>
                    📅{" "}
                    {formatDate(
                      attempt.submittedAt ||
                      attempt.createdAt
                    )}
                  </span>

                </div>

              </div>

            ))}

          </div>
        )}

    </div>
  );
};

export default AttemptHistory;