
import "../css/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div>
          <h3>Digital Exam</h3>
          <span>
        © {new Date().getFullYear()} DigitalExam.
        All rights reserved.</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;