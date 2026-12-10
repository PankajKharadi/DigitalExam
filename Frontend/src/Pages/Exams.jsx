import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Services/api";
import "../css/Exams.css";

const Exams = () => {
  const navigate = useNavigate();

  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const response = await api.get("/exams");

      setExams(response.data.exams || []);

    } catch (error) {
      console.error(
        "Fetch Exams Error:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Unable to load exams"
      );

    } finally {
      setLoading(false);
    }
  };

  const handleExamClick = (examId) => {
    navigate(`/exam/${examId}`);
  };

  return (
    <div className="exams-page">

      <div className="exams-header">
        <h1>Government Exams</h1>

        <p>
          Select an exam to start your
          preparation.
        </p>
      </div>

      {loading && (
        <div className="exams-message">
          Loading exams...
        </div>
      )}

      {error && (
        <div className="exams-error">
          {error}
        </div>
      )}

      {!loading &&
        !error &&
        exams.length === 0 && (
          <div className="exams-message">
            No exams available.
          </div>
        )}

      {!loading &&
        !error &&
        exams.length > 0 && (

          <div className="exams-grid">

            {exams.map((exam) => (

              <div
                className="exam-card"
                key={exam._id}
              >

                <div className="exam-icon">
                  📚
                </div>

                <h2>
                  {exam.name}
                </h2>

                {exam.description && (
                  <p>
                    {exam.description}
                  </p>
                )}

                <button
                  onClick={() =>
                    handleExamClick(
                      exam._id
                    )
                  }
                >
                  View Exam
                </button>

              </div>

            ))}

          </div>

        )}

    </div>
  );
};

export default Exams;