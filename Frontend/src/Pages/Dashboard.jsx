import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Services/api";
// import { useLanguage } from "../Context/LanguageContext";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!token || !storedUser) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(storedUser));

    fetchExams();
  }, [navigate]);

  const fetchExams = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/exams");

      setExams(response.data.exams || []);
    } catch (error) {
      console.error("Fetch Exams Error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to load exams"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const handleStartPreparation = (exam) => {
    navigate(`/exam/${exam._id}`);
  };

  return (
    <div className="dashboard">

      {/* Main Content */}
      <main className="dashboard-content">

        <section className="welcome-section">

          <h1>
            Welcome, {user?.name} 👋
          </h1>

          <p>
            Prepare for government exams and track your performance.
          </p>
        </section>



      </main>

    </div>
  );
}

export default Dashboard;

