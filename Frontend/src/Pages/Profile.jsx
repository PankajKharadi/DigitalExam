import { useEffect, useState } from "react";
import api from "../Services/api";
import "../css/Profile.css";

function Profile() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || {}
  );

  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    dateOfBirth: "",
    state: "",
    education: "",
    preferredLanguage: ""
  });

  useEffect(() => {
    fetchAttempts();
  }, []);

  // ==========================
  // FETCH ATTEMPTS
  // ==========================
  const fetchAttempts = async () => {
    try {
      const response = await api.get("/attempts/my-attempts");

      if (response.data.success) {
        setAttempts(response.data.attempts || []);
      }
    } catch (error) {
      console.error("Profile Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // EDIT PROFILE
  // ==========================
  const handleEditProfile = () => {
    setFormData({
      name: user.name || "",
      mobile: user.mobile || "",
      dateOfBirth: user.dateOfBirth
        ? new Date(user.dateOfBirth)
            .toISOString()
            .split("T")[0]
        : "",
      state: user.state || "",
      education: user.education || "",
      preferredLanguage: user.preferredLanguage || ""
    });

    setEditing(true);
  };

  // ==========================
  // INPUT CHANGE
  // ==========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      const onlyNumbers = value
        .replace(/\D/g, "")
        .slice(0, 10);

      setFormData((prev) => ({
        ...prev,
        mobile: onlyNumbers
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // ==========================
  // SAVE PROFILE
  // ==========================
  const handleSaveProfile = async (e) => {
    e.preventDefault();

    const {
      name,
      mobile,
      dateOfBirth,
      state,
      education,
      preferredLanguage
    } = formData;

    if (
      !name.trim() ||
      !mobile.trim() ||
      !dateOfBirth ||
      !state.trim() ||
      !education.trim() ||
      !preferredLanguage
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      alert("Mobile number must contain exactly 10 digits.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(
        "/auth/profile",
        formData
      );

      if (response.data.success) {
        const updatedUser = {
          ...user,
          ...response.data.user
        };

        setUser(updatedUser);

        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );

        setEditing(false);

        alert("Profile updated successfully.");
      }
    } catch (error) {
      console.error("Update Profile Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================
  // CANCEL EDIT
  // ==========================
  const handleCancelEdit = () => {
    setEditing(false);
  };

  // ==========================
  // STATISTICS
  // ==========================
  const totalTests = attempts.length;

  const totalQuestions = attempts.reduce(
    (total, attempt) =>
      total + (attempt.totalQuestions || 0),
    0
  );

  const totalCorrect = attempts.reduce(
    (total, attempt) =>
      total + (attempt.correctCount || 0),
    0
  );

  const totalScore = attempts.reduce(
    (total, attempt) =>
      total + (attempt.score || 0),
    0
  );

  const totalMarks = attempts.reduce(
    (total, attempt) =>
      total + (attempt.totalMarks || 0),
    0
  );

  const accuracy =
    totalQuestions > 0
      ? ((totalCorrect / totalQuestions) * 100).toFixed(1)
      : 0;

  const averageScore =
    totalTests > 0 && totalMarks > 0
      ? ((totalScore / totalMarks) * 100).toFixed(1)
      : 0;

  const bestScore =
    attempts.length > 0
      ? Math.max(
          ...attempts.map(
            (attempt) => attempt.percentage || 0
          )
        )
      : 0;

  // ==========================
  // CHART
  // ==========================
  const chartAttempts = [...attempts]
    .slice(0, 10)
    .reverse();

  const chartWidth = 700;
  const chartHeight = 300;
  const chartPadding = 45;

  const getX = (index) => {
    if (chartAttempts.length === 1) {
      return chartWidth / 2;
    }

    return (
      chartPadding +
      (index *
        (chartWidth - chartPadding * 2)) /
        (chartAttempts.length - 1)
    );
  };

  const getY = (percentage) => {
    return (
      chartHeight -
      chartPadding -
      (percentage / 100) *
        (chartHeight - chartPadding * 2)
    );
  };

  const chartPoints = chartAttempts
    .map(
      (attempt, index) =>
        `${getX(index)},${getY(
          Number(attempt.percentage) || 0
        )}`
    )
    .join(" ");

  const formatDate = (date) => {
    if (!date) {
      return "N/A";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  if (loading) {
    return (
      <div className="profile-message">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="profile-page">
      <main className="profile-container">

        {/* ==========================
            PROFILE HEADER
        ========================== */}
        <section className="profile-header-card">

          <div className="profile-avatar">
            {user?.name
              ? user.name.charAt(0).toUpperCase()
              : "U"}
          </div>

          <div className="profile-header-info">
            <h1>{user?.name || "User"}</h1>

            <p>
              {user?.email || "No email available"}
            </p>

            <span className="profile-role">
              Exam Preparation User
            </span>
          </div>

          {!editing && (
            <button
              className="edit-profile-button"
              type="button"
              onClick={handleEditProfile}
            >
              Edit Profile
            </button>
          )}

        </section>

        {/* ==========================
            EDIT PROFILE FORM
        ========================== */}
        {editing && (
          <section className="profile-section edit-profile-section">

            <div className="profile-section-heading">
              <div>
                <h2>Edit Profile</h2>
                <p className="chart-subtitle">
                  Update your personal information
                </p>
              </div>
            </div>

            <form
              className="profile-edit-form"
              onSubmit={handleSaveProfile}
            >

              {/* Name */}
              <div className="profile-form-group">
                <label>Name</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                />
              </div>

              {/* Email */}
              <div className="profile-form-group">
                <label>Email</label>

                <input
                  type="email"
                  value={user.email || ""}
                  disabled
                />

                <small>
                  Email cannot be changed.
                </small>
              </div>

              {/* Mobile */}
              <div className="profile-form-group">
                <label>Mobile Number</label>

                <input
                  type="text"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  maxLength="10"
                  placeholder="Enter 10 digit mobile number"
                />
              </div>

              {/* DOB */}
              <div className="profile-form-group">
                <label>Date of Birth</label>

                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
              </div>

              {/* State */}
              <div className="profile-form-group">
                <label>State</label>

                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Enter your state"
                />
              </div>

              {/* Education */}
              <div className="profile-form-group">
                <label>Education</label>

                <input
                  type="text"
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  placeholder="Enter your education"
                />
              </div>

              {/* Language */}
              <div className="profile-form-group">
                <label>Preferred Language</label>

                <select
                  name="preferredLanguage"
                  value={formData.preferredLanguage}
                  onChange={handleChange}
                >
                  <option value="">
                    Select language
                  </option>

                  <option value="en">
                    English
                  </option>

                  <option value="gu">
                    Gujarati
                  </option>

                  <option value="hi">
                    Hindi
                  </option>
                </select>
              </div>

              {/* Buttons */}
              <div className="profile-form-actions">

                <button
                  type="button"
                  className="cancel-profile-button"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-profile-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : "Save Changes"}
                </button>

              </div>

            </form>
          </section>
        )}

        {/* ==========================
            STATISTICS
        ========================== */}
        <section className="profile-section">

          <div className="profile-section-heading">
            <h2>Preparation Statistics</h2>
          </div>

          <div className="stats-grid">

            <div className="stat-card">
              <span className="stat-label">
                Tests Attempted
              </span>
              <strong>{totalTests}</strong>
            </div>

            <div className="stat-card">
              <span className="stat-label">
                Questions Solved
              </span>
              <strong>{totalQuestions}</strong>
            </div>

            <div className="stat-card">
              <span className="stat-label">
                Accuracy
              </span>
              <strong>{accuracy}%</strong>
            </div>

            <div className="stat-card">
              <span className="stat-label">
                Average Score
              </span>
              <strong>{averageScore}%</strong>
            </div>

            <div className="stat-card">
              <span className="stat-label">
                Best Score
              </span>
              <strong>{bestScore}%</strong>
            </div>

            <div className="stat-card">
              <span className="stat-label">
                Correct Answers
              </span>
              <strong>{totalCorrect}</strong>
            </div>

          </div>
        </section>

        {/* ==========================
            PERFORMANCE
        ========================== */}
        <section className="profile-section performance-section">

          <div className="profile-section-heading">

            <div>
              <h2>Performance Overview</h2>

              <p className="chart-subtitle">
                Your performance in the last 10 tests
              </p>
            </div>

          </div>

          {chartAttempts.length === 0 ? (

            <div className="chart-empty">

              <div className="chart-empty-icon">
                📈
              </div>

              <h3>
                No performance data yet
              </h3>

              <p>
                Complete a test to see your
                performance graph.
              </p>

            </div>

          ) : (

            <div className="chart-wrapper">

              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="performance-chart"
                preserveAspectRatio="none"
              >

                {[0, 25, 50, 75, 100].map(
                  (value) => (
                    <line
                      key={value}
                      x1={chartPadding}
                      y1={getY(value)}
                      x2={
                        chartWidth -
                        chartPadding
                      }
                      y2={getY(value)}
                      className="chart-grid-line"
                    />
                  )
                )}

                {[0, 25, 50, 75, 100].map(
                  (value) => (
                    <text
                      key={value}
                      x="5"
                      y={getY(value) + 5}
                      className="chart-label"
                    >
                      {value}%
                    </text>
                  )
                )}

                <polyline
                  points={chartPoints}
                  className="performance-line"
                />

                {chartAttempts.map(
                  (attempt, index) => {

                    const percentage =
                      Number(
                        attempt.percentage
                      ) || 0;

                    return (
                      <g key={attempt._id}>

                        <circle
                          cx={getX(index)}
                          cy={getY(
                            percentage
                          )}
                          r="6"
                          className="chart-point"
                        />

                        <text
                          x={getX(index)}
                          y={
                            getY(
                              percentage
                            ) - 12
                          }
                          textAnchor="middle"
                          className="chart-value"
                        >
                          {percentage}%
                        </text>

                      </g>
                    );
                  }
                )}

              </svg>

              <div className="chart-test-labels">

                {chartAttempts.map(
                  (attempt, index) => (
                    <div
                      key={attempt._id}
                      className="chart-test-label"
                    >

                      <span>
                        Test {index + 1}
                      </span>

                      <small>
                        {formatDate(
                          attempt.createdAt
                        )}
                      </small>

                    </div>
                  )
                )}

              </div>

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default Profile;

