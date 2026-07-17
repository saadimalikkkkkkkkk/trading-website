import Navbar from "../components/Navbar";
import "./Services.css";

function Services() {
  return (
    <>
      <Navbar />

      <section className="services-page">

        <h1>Our Services</h1>

        <p className="services-subtitle">
          Everything you need to become a consistently profitable trader.
        </p>

        <div className="services-grid">

          {/* Signals */}

          <div className="service-card">

            <h2>📈 Signals</h2>

            <p>
              Receive high-quality trading signals with detailed entries,
              stop loss, take profit levels, and market updates.
            </p>

            <ul>
              <li>✔ Daily Trading Signals</li>
              <li>✔ Entry & Exit Levels</li>
              <li>✔ Stop Loss & Take Profit</li>
              <li>✔ Risk Management</li>
              <li>✔ Market Analysis</li>
            </ul>

            <a
              href="https://wa.me/923041647771"
              target="_blank"
              rel="noreferrer"
              className="service-btn"
            >
              💬 Contact on WhatsApp
            </a>

          </div>

          {/* Online Classes */}

          <div className="service-card">

            <h2>🎓 Online Classes</h2>

            <p>
              Learn trading from the ground up with structured lessons,
              live sessions, and practical market examples.
            </p>

            <ul>
              <li>✔ Beginner to Advanced</li>
              <li>✔ Live Online Classes</li>
              <li>✔ Trading Psychology</li>
              <li>✔ Market Structure</li>
              <li>✔ Lifetime Support</li>
            </ul>

            <a
              href="https://wa.me/923041647771"
              target="_blank"
              rel="noreferrer"
              className="service-btn"
            >
              💬 Contact on WhatsApp
            </a>

          </div>

          {/* Private Mentorship */}

          <div className="service-card">

            <h2>👤 Private Mentorship</h2>

            <p>
              Work one-on-one with an experienced trader through
              personalized coaching and direct guidance.
            </p>

            <ul>
              <li>✔ One-on-One Sessions</li>
              <li>✔ Personalized Trading Plan</li>
              <li>✔ Trade Reviews</li>
              <li>✔ Direct WhatsApp Support</li>
              <li>✔ Performance Improvement</li>
            </ul>

            <a
              href="https://wa.me/923041647771"
              target="_blank"
              rel="noreferrer"
              className="service-btn"
            >
              💬 Contact on WhatsApp
            </a>

          </div>

        </div>

      </section>
    </>
  );
}

export default Services;