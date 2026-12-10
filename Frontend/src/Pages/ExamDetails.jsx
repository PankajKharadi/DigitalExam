import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../Services/api";

function ExamDetails() {
  const { examId } = useParams();
  const navigate = useNavigate();

  const [exam, setExam] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchExamDetails();
  }, [examId]);

  const fetchExamDetails = async () => {
    try {
      setLoading(true);
      setError("");

      // Get all exams
      const examResponse = await api.get("/exams");

      const selectedExam = examResponse.data.exams.find(
        (item) => item._id === examId
      );

      if (!selectedExam) {
        setError("Exam not found");
        return;
      }

      setExam(selectedExam);

      // Get subjects of selected exam
      const subjectResponse = await api.get(
        `/subjects/exam/${examId}`
      );

      setSubjects(subjectResponse.data.subjects || []);

    } catch (error) {
      console.error("Exam Details Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load exam details"
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // START PREPARATION
  // =========================
  const handleStartSubject = (subject) => {
    navigate(
      `/test-setup/${examId}/${subject._id}`
    );
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="dashboard-message">
        Loading exam details...
      </div>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error) {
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

        {/* =========================
            EXAM INFORMATION
        ========================= */}

        <section className="welcome-section">

          <h1>
            {exam.name}
          </h1>

          <p>
            {exam.description ||
              "Prepare for this government examination."}
          </p>

        </section>

        {/* =========================
            EXAM DETAILS
        ========================= */}

        <section className="exam-section">

          <div className="section-heading">

            <h2>
              Exam Information
            </h2>

          </div>

          <div className="exam-grid">

            <div className="exam-card">

              <div className="exam-detail">

                <span>
                  Conducting Body
                </span>

                <strong>
                  {exam.conductingBody ||
                    "Not specified"}
                </strong>

              </div>

              <div className="exam-detail">

                <span>
                  Eligibility
                </span>

                <strong>
                  {exam.eligibility ||
                    "Not specified"}
                </strong>

              </div>

              <div className="exam-detail">

                <span>
                  Total Marks
                </span>

                <strong>
                  {exam.totalMarks}
                </strong>

              </div>

              <div className="exam-detail">

                <span>
                  Duration
                </span>

                <strong>
                  {exam.duration} Minutes
                </strong>

              </div>

            </div>

          </div>

        </section>

        {/* =========================
            SUBJECTS
        ========================= */}

        <section className="exam-section">

          <div className="section-heading">

            <h2>
              Subjects
            </h2>

            <span>
              {subjects.length} Subjects
            </span>

          </div>

          {subjects.length === 0 ? (

            <div className="dashboard-message">
              No subjects available for this exam yet.
            </div>

          ) : (

            <div className="exam-grid">

              {subjects.map((subject) => (

                <div
                  className="exam-card"
                  key={subject._id}
                >

                  {/* Subject Header */}

                  <div className="exam-card-header">

                    <h3>
                      {subject.name}
                    </h3>

                    <span className="exam-status">
                      Active
                    </span>

                  </div>

                  {/* Subject Description */}

                  <p className="exam-description">

                    {subject.description ||
                      `Practice ${subject.name} questions and improve your preparation.`}

                  </p>

                  {/* Start Preparation */}

                  <button
                    className="start-button"
                    onClick={() =>
                      handleStartSubject(subject)
                    }
                  >
                    Start Preparation →
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default ExamDetails;