import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../Services/api";
import { Eye, EyeOff } from "lucide-react";
import "../css/Register.css"
function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    dateOfBirth: "",
    state: "",
    education: "",
    preferredLanguage: "en"
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // ==========================
  // HANDLE INPUT CHANGE
  // ==========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Mobile: only numbers and maximum 10 digits
    if (name === "mobile") {
      const onlyNumbers = value.replace(/\D/g, "");

      setFormData({
        ...formData,
        mobile: onlyNumbers.slice(0, 10)
      });

      return;
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // ==========================
  // PASSWORD VALIDATION
  // ==========================
  const isPasswordValid = (password) => {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[@$!%*?&]/.test(password)
    );
  };

  // ==========================
  // EMAIL VALIDATION
  // ==========================
  const isEmailValid = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // ==========================
  // FORM SUBMIT
  // ==========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // ==========================
    // CHECK EMPTY FIELDS
    // ==========================
    const missingFields = [];

    if (!formData.name.trim()) {
      missingFields.push("Name");
    }

    if (!formData.email.trim()) {
      missingFields.push("Email");
    }

    if (!formData.password) {
      missingFields.push("Password");
    }

    if (!formData.confirmPassword) {
      missingFields.push("Confirm Password");
    }

    if (!formData.mobile) {
      missingFields.push("Mobile Number");
    }

    if (!formData.dateOfBirth) {
      missingFields.push("Date of Birth");
    }

    if (!formData.state) {
      missingFields.push("State");
    }

    if (!formData.education) {
      missingFields.push("Education");
    }

    if (!formData.preferredLanguage) {
      missingFields.push("Preferred Language");
    }

    if (missingFields.length > 0) {
      setError(
        `Please fill the following fields: ${missingFields.join(", ")}`
      );
      return;
    }

    // ==========================
    // EMAIL VALIDATION
    // ==========================
    if (!isEmailValid(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // ==========================
    // MOBILE VALIDATION
    // ==========================
    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      setError("Mobile number must contain exactly 10 digits.");
      return;
    }

    // ==========================
    // PASSWORD VALIDATION
    // ==========================
    if (!isPasswordValid(formData.password)) {
      setError(
        "Password must be at least 8 characters and contain uppercase, lowercase, number and special character."
      );
      return;
    }

    // ==========================
    // CONFIRM PASSWORD
    // ==========================
    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    setLoading(true);

    try {
      // Don't send confirmPassword to backend
      const registrationData = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        mobile: formData.mobile,
        dateOfBirth: formData.dateOfBirth,
        state: formData.state,
        education: formData.education,
        preferredLanguage: formData.preferredLanguage
      };

      const response = await api.post(
        "/auth/register",
        registrationData
      );

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        {/* ==========================
            HEADER
        ========================== */}
        <div className="auth-header">
          <h1> <span>Digital</span>Exam</h1>
          <p>Create your account</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* ==========================
              NAME
          ========================== */}
          <div className="input-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* ==========================
              EMAIL
          ========================== */}
          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* ==========================
              PASSWORD
          ========================== */}

          <div className="input-group">
            <label>Password</label>

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>



          {/* ==========================
              CONFIRM PASSWORD
          ========================== */}
        
          <div className="input-group">
            <label>Confirm Password</label>

            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>
        


          {/* ==========================
              MOBILE
          ========================== */}
          <div className="input-group">
            <label>Mobile Number</label>

            <input
              type="tel"
              name="mobile"
              placeholder="Enter 10 digit mobile number"
              value={formData.mobile}
              onChange={handleChange}
              maxLength="10"
              inputMode="numeric"
              required
            />
          </div>

          {/* ==========================
              DATE OF BIRTH
          ========================== */}
          <div className="input-group">
            <label>Date of Birth</label>

            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          {/* ==========================
              STATE
          ========================== */}
          <div className="input-group">
            <label>State</label>

            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            >
              <option value="">Select State</option>
              <option value="Gujarat">Gujarat</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Madhya Pradesh">
                Madhya Pradesh
              </option>
              <option value="Delhi">Delhi</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* ==========================
              EDUCATION
          ========================== */}
          <div className="input-group">
            <label>Education</label>

            <select
              name="education"
              value={formData.education}
              onChange={handleChange}
              required
            >
              <option value="">Select Education</option>
              <option value="10th">10th Pass</option>
              <option value="12th">12th Pass</option>
              <option value="Diploma">Diploma</option>
              <option value="Graduate">Graduate</option>
              <option value="Post Graduate">
                Post Graduate
              </option>
            </select>
          </div>

          {/* ==========================
              PREFERRED LANGUAGE
          ========================== */}
          <div className="input-group">
            <label>Preferred Language</label>

            <select
              name="preferredLanguage"
              value={formData.preferredLanguage}
              onChange={handleChange}
              required
            >
              <option value="en">English</option>
              <option value="gu">ગુજરાતી</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>

          {/* ==========================
              ERROR MESSAGE
          ========================== */}
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* ==========================
              SUCCESS MESSAGE
          ========================== */}
          {message && (
            <div className="success-message">
              {message}
            </div>
          )}

          {/* ==========================
              SUBMIT BUTTON
          ========================== */}
          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

        {/* ==========================
            LOGIN LINK
        ========================== */}
        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </div>

      </div>

    </div>
  );
}

export default Register;

