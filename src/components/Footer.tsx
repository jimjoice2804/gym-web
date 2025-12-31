const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-icon">💪</span>
              POWER<span>GYM</span>
            </a>
            <p>
              Transform your body, transform your life. Join our community of
              fitness enthusiasts and achieve your goals with expert guidance.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#packages">Packages</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#location">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              <li>
                <a href="#packages">Personal Training</a>
              </li>
              <li>
                <a href="#packages">Group Classes</a>
              </li>
              <li>
                <a href="#packages">Nutrition Plan</a>
              </li>
              <li>
                <a href="#packages">Body Assessment</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Follow Us</h4>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                📘
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                📸
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                📺
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} PowerGym. All rights reserved. Built with 💪</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
