
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./Pages/Login";
import Register from "./Pages/Register";

import Dashboard from "./Pages/Dashboard";
import ExamDetails from "./Pages/ExamDetails";
import TestSetup from "./Pages/TestSetup";
import Practice from "./Pages/Practice";
import Result from "./Pages/Result";
import AttemptHistory from "./Pages/AttemptHistory";
import MainLayout from "./Layout/MainLayout";
import Exams from "./Pages/Exams";
import Profile from "./Pages/Profile";
import Ranking from "./Pages/Ranking";
import SmartStudy from "./Pages/SmartStudy";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public Pages */}

        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* Common Layout */}

        <Route element={<MainLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/exam/:examId"
            element={<ExamDetails />}
          />

          <Route
            path="/test-setup/:examId/:subjectId"
            element={<TestSetup />}
          />

          <Route
            path="/practice"
            element={<Practice />}
          />

          <Route
            path="/result"
            element={<Result />}
          />

          <Route
            path="/attempt-history"
            element={<AttemptHistory />}
          />

          <Route
            path="/exams"
            element={<Exams />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/ranking"
            element={<Ranking />}
          />

          {/* Smart Study */}

          <Route
            path="/smart-study"
            element={<SmartStudy />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;

