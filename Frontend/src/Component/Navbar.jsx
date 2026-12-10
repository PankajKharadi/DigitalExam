// import { useNavigate } from "react-router-dom";
// import "../css/Navbar.css";

// const Navbar = () => {
//   const navigate = useNavigate();

//   const user = JSON.parse(
//     localStorage.getItem("user")
//   );

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     navigate("/login");
//   };

//   return (
//     <header className="navbar">

//       <div
//         className="navbar-logo"
//         onClick={() => navigate("/dashboard")}
//       >
//         Digital<span>Exam</span>
//       </div>

//       <nav className="navbar-links">
//         <button
//           onClick={() =>
//             navigate("/dashboard")
//           }
//         >
//           Home
//         </button>
//         <button
//           onClick={() => navigate("/exams")}
//         >
//           Exams
//         </button>
//         <button onClick={() => navigate("/smart-study")}>
//           Smart Study
//         </button>
        
//         <button
//           onClick={() =>
//             navigate("/attempt-history")
//           }
//         >
//           History
//         </button>
//         <button onClick={() => navigate("/ranking")}>
//           Ranking
//         </button>
//         <button onClick={() => navigate("/profile")}>
//           Profile
//         </button>
//       </nav>

//       <div className="navbar-right">

//         <div className="navbar-user">
//           <span className="user-icon">
//             👤
//           </span>

//           <span>
//             {user?.name || "User"}
//           </span>
//         </div>

//         <button
//           className="logout-btn"
//           onClick={handleLogout}
//         >
//           Logout
//         </button>

//       </div>

//     </header>
//   );
// };

// export default Navbar;



import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setMenuOpen(false);
    navigate("/login");
  };

  const goTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div
          className="navbar-logo"
          onClick={() => goTo("/dashboard")}
        >
           <img
            className="logo"
        src="DigitalExam.png"
        alt="Background"
        width="30px"
      />
          Digital<span>Exam</span>
        </div>

        <nav className="navbar-links">
          <button onClick={() => goTo("/dashboard")}>Home</button>
          <button onClick={() => goTo("/exams")}>Exams</button>
          <button onClick={() => goTo("/smart-study")}>Smart Study</button>
          <button onClick={() => goTo("/attempt-history")}>History</button>
          <button onClick={() => goTo("/ranking")}>Ranking</button>
          <button onClick={() => goTo("/profile")}>Profile</button>
        </nav>

        <div className="navbar-right">
          <div className="navbar-user">
            <span className="user-icon">👤</span>
            <span>{user?.name || "User"}</span>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>

          <button
            type="button"
            className="menu-toggle-btn"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-user-info">
            <span>👤</span>
            <span>{user?.name || "User"}</span>
          </div>

          <button onClick={() => goTo("/dashboard")}>Home</button>
          <button onClick={() => goTo("/exams")}>Exams</button>
          <button onClick={() => goTo("/smart-study")}>Smart Study</button>
          <button onClick={() => goTo("/attempt-history")}>History</button>
          <button onClick={() => goTo("/ranking")}>Ranking</button>
          <button onClick={() => goTo("/profile")}>Profile</button>

          <button className="mobile-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;