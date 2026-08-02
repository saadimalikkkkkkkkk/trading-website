import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Mikayl Trades</h2>

          <p>
            Trading education, market insights, and AI-powered
            chart analysis tools for modern traders.
          </p>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            Office M/7, Mashriq Centre, Street 6/A, Block 14,
            Gulshan-e-Iqbal, Karachi East, Pakistan
          </p>

          <p>
            Email:{" "}
            <a href="mailto:mikaylshaikh@gmail.com">
              mikaylshaikh@gmail.com
            </a>
          </p>

          <p>
            Phone:{" "}
            <a
              href="https://wa.me/923392297771"
              target="_blank"
              rel="noreferrer"
            >
              +92 339 2297771
            </a>
          </p>
        </div>

      </div>

      <div className="footer-bottom">

        <div className="footer-legal">
          <Link to="/privacy-policy">
            Privacy Policy
          </Link>

          <span>•</span>

          <Link to="/terms">
            Terms & Conditions
          </Link>

          <span>•</span>

          <Link to="/refund-policy">
            Refund Policy
          </Link>

          <span>•</span>

          <Link to="/service-delivery">
            Service Delivery Policy
          </Link>
          <span>•</span>

<Link to="/risk-disclosure">
  Risk Disclosure
</Link>
        </div>

        <p className="footer-disclaimer">
          Trading involves financial risk. Information provided by
          Mikayl Trades is for educational and informational purposes
          only and should not be considered financial or investment advice.
        </p>

        <p className="footer-copyright">
          © 2026 Mikayl Trades. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;