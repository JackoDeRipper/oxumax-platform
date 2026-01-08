import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <img
            src="/Assets/Images/logo.png"
            alt="Logo"
            className="footer-logo"
          />
        </div>
        
        <div className="footer-center-wrapper">
          <div className="footer-center">
            <a href="/about">Haqqımızda</a>
            <a href="/contact">Əlaqə</a>
            <a href="/privacy">Məxfilik Siyasəti</a>
            <a href="/help">Kömək</a>
            <a href="/terms">Şərtlər və Tələblər</a>
          </div>
        </div>

        <div className="footer-right social-icons">
          <a href="#">
            <img src="/Assets/Icons/facebook.png" alt="Facebook" />
          </a>
          <a href="#">
            <img src="/Assets/Icons/instagram.png" alt="Instagram" />
          </a>
          <a href="#">
            <img src="/Assets/Icons/twitter.svg" alt="Twitter" />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 OxuMax. Bütün hüquqlar qorunur.
      </div>
    </footer>
  );
};

export default Footer;
