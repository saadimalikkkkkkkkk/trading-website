import "./Pricing.css";
import Navbar from "../components/Navbar";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Pricing() {
  const navigate = useNavigate();

  const handleFreePlan = () => {
    if (auth.currentUser) {
      navigate("/ai-analysis");
    } else {
      navigate("/register");
    }
  };

  const handleProPlan = () => {
  if (!auth.currentUser) {
    navigate("/register");
    return;
  }

  const message = encodeURIComponent(
    "Hi, I'm interested in purchasing the Mikayl Trades AI Pro plan."
  );

  window.open(
    `https://wa.me/923392297771?text=${message}`,
    "_blank"
  );
};

  return (
    <>
      <Navbar />

      <section className="pricing-page">
        <div className="pricing-header">
          <span className="pricing-label">
            SIMPLE PRICING
          </span>

          <h1>Choose Your Plan</h1>

          <p>
            Unlock AI-powered Liquidity Precision Theory chart analysis
            and take your trading workflow to the next level.
          </p>
        </div>

        <div className="pricing-grid">

          {/* FREE PLAN */}

          <div className="pricing-card">
            <div className="plan-name">
              Free
            </div>

            <div className="plan-price">
              <span className="currency">$</span>
              <span className="price">0</span>
              <span className="period">/ month</span>
            </div>

            <p className="plan-description">
              Get started with Liquidity Precision AI and analyze your
              trading charts for free.
            </p>

            <div className="plan-divider"></div>

            <ul className="plan-features">
              <li>✓ 3 AI chart analyses per day</li>
              <li>✓ Liquidity analysis</li>
              <li>✓ Market structure analysis</li>
              <li>✓ Entry, stop loss & take profit</li>
              <li>✓ Risk-to-reward analysis</li>
              <li>✓ AI confidence score</li>
            </ul>

            <button
              className="free-plan-btn"
              onClick={handleFreePlan}
            >
              Get Started Free
            </button>
          </div>

          {/* PRO PLAN */}

          <div className="pricing-card pro-card">

            <div className="popular-badge">
              MOST POPULAR
            </div>

            <div className="plan-name pro-name">
              Pro
            </div>

            <div className="plan-price">
              <span className="currency">$</span>
              <span className="price">20</span>
              <span className="period">/ month</span>
            </div>

            <p className="plan-description">
              For active traders who need more AI-powered chart analysis
              every day.
            </p>

            <div className="plan-divider"></div>

            <ul className="plan-features">
              <li>✓ 20 AI chart analyses per day</li>
              <li>✓ Everything included in Free</li>
              <li>✓ Higher daily analysis limit</li>
              <li>✓ Advanced LPT chart analysis</li>
              <li>✓ Entry, stop loss & take profit</li>
              <li>✓ Risk-to-reward analysis</li>
              <li>✓ AI confidence score</li>
              <li>✓ Future Pro features</li>
            </ul>

            <button
              className="pro-plan-btn"
              onClick={handleProPlan}
            >
              Upgrade to Pro
            </button>

          </div>

        </div>

        <p className="pricing-note">
          All plans are subject to fair usage limits and service
          availability.
        </p>

      </section>
    </>
  );
}

export default Pricing;