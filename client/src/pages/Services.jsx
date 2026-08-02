import Navbar from "../components/Navbar";
import "./Services.css";
import { Link } from "react-router-dom";

function Services() {
  return (
    <>
      <Navbar />

      <section className="services-page">
        <h1>Our Services</h1>

        <p className="services-subtitle">
          Trading education, market insights, mentorship, and AI-powered
          tools designed to support traders at every stage of their journey.
        </p>

        <div className="services-grid">

          {/* 1. AI Chart Analysis */}

          <div className="service-card">
            <h2>🤖 AI Chart Analysis</h2>

            <p>
              Upload a trading chart and receive AI-powered analysis based
              on market structure, liquidity, and Liquidity Precision Theory.
            </p>

            <ul>
              <li>✔ Market Bias Analysis</li>
              <li>✔ Liquidity Analysis</li>
              <li>✔ Market Structure</li>
              <li>✔ Entry & Exit Insights</li>
              <li>✔ Risk-to-Reward Analysis</li>
            </ul>

            <Link to="/ai-analysis" className="service-btn">
              Analyze a Chart
            </Link>
          </div>

          {/* 2. AI Pro */}

          <div className="service-card">
            <h2>⭐ Liquidity Precision AI Pro</h2>

            <p>
              Our premium AI analysis plan for active traders who require
              a higher daily chart analysis limit.
            </p>

            <ul>
              <li>✔ 20 AI Chart Analyses Per Day</li>
              <li>✔ Advanced LPT Analysis</li>
              <li>✔ Entry & Stop Loss Insights</li>
              <li>✔ Take Profit Analysis</li>
              <li>✔ AI Confidence Score</li>
            </ul>

            <Link to="/pricing" className="service-btn">
              View Pricing
            </Link>
          </div>

          {/* 3. Signals */}

          <div className="service-card">
            <h2>📈 Trading Signals</h2>

            <p>
              Receive trading signals with detailed entries, stop loss,
              take profit levels, and relevant market updates.
            </p>

            <ul>
              <li>✔ Trading Signals</li>
              <li>✔ Entry & Exit Levels</li>
              <li>✔ Stop Loss & Take Profit</li>
              <li>✔ Risk Management</li>
              <li>✔ Market Analysis</li>
            </ul>

            <a
              href="https://wa.me/923392297771"
              target="_blank"
              rel="noreferrer"
              className="service-btn"
            >
              💬 Contact on WhatsApp
            </a>
          </div>

          {/* 4. Online Classes */}

          <div className="service-card">
            <h2>🎓 Online Trading Classes</h2>

            <p>
              Learn trading through structured lessons, live sessions,
              and practical market examples.
            </p>

            <ul>
              <li>✔ Beginner to Advanced Concepts</li>
              <li>✔ Live Online Classes</li>
              <li>✔ Trading Psychology</li>
              <li>✔ Market Structure</li>
              <li>✔ Student Support</li>
            </ul>

            <a
              href="https://wa.me/923392297771"
              target="_blank"
              rel="noreferrer"
              className="service-btn"
            >
              💬 Contact on WhatsApp
            </a>
          </div>

          {/* 5. Private Mentorship */}

          <div className="service-card">
            <h2>👤 Private Mentorship</h2>

            <p>
              Receive personalized trading education and direct guidance
              through one-on-one mentorship.
            </p>

            <ul>
              <li>✔ One-on-One Sessions</li>
              <li>✔ Personalized Trading Plan</li>
              <li>✔ Trade Reviews</li>
              <li>✔ Direct Support</li>
              <li>✔ Performance Improvement</li>
            </ul>

            <a
              href="https://wa.me/923392297771"
              target="_blank"
              rel="noreferrer"
              className="service-btn"
            >
              💬 Contact on WhatsApp
            </a>
          </div>

          {/* 6. Liquidity Precision Theory */}

          <div className="service-card">
            <h2>💧 Liquidity Precision Theory</h2>

            <p>
              Learn the Liquidity Precision Theory framework developed
              by Mikayl Shahid for analyzing liquidity, market structure,
              and trade execution.
            </p>

            <ul>
              <li>✔ Liquidity Mapping</li>
              <li>✔ Market Structure</li>
              <li>✔ Liquidity Sweeps</li>
              <li>✔ Precision Execution</li>
              <li>✔ Risk Management Concepts</li>
            </ul>

            <a
              href="https://wa.me/923392297771"
              target="_blank"
              rel="noreferrer"
              className="service-btn"
            >
              Learn More
            </a>
          </div>

          {/* 7. Market Analysis */}

          <div className="service-card">
            <h2>📊 Market Analysis</h2>

            <p>
              Access market insights designed to help traders better
              understand price action and potential market opportunities.
            </p>

            <ul>
              <li>✔ Market Structure Insights</li>
              <li>✔ Liquidity Observations</li>
              <li>✔ Price Action Analysis</li>
              <li>✔ Market Bias</li>
              <li>✔ Trading Insights</li>
            </ul>

            <Link to="/markets" className="service-btn">
              View Markets
            </Link>
          </div>

          {/* 8. Trading Community */}

          <div className="service-card">
            <h2>🌐 Trading Community</h2>

            <p>
              Connect with the Mikayl Trades community to learn, discuss
              trading concepts, and engage with other traders.
            </p>

            <ul>
              <li>✔ Trader Community</li>
              <li>✔ Trading Discussions</li>
              <li>✔ Educational Insights</li>
              <li>✔ Community Support</li>
              <li>✔ Market Discussions</li>
            </ul>

            <Link to="/contact" className="service-btn">
              Contact Us
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default Services;