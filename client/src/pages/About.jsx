import "./About.css";
import Navbar from "../components/Navbar";

import mikayl from "../assets/images/mikayl.jpg";
import basim from "../assets/images/basim.jpg";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-page">
        <h1>Meet Your Mentor</h1>

        <p className="about-subtitle">
          Learn directly from Mikayl Shahid, dedicated to helping you
          master the markets.
        </p>

        <div className="mentor-grid">

          {/* Mikayl */}
          <div className="mentor-card">
            <div className="mentor-image">
              <img src={mikayl} alt="Mikayl Shahid" />
            </div>

            <h2>Mikayl Shahid</h2>

            <h4>Founder & Lead Trader</h4>

            <p>
              Mikayl specializes in market structure, price action, and
              disciplined risk management. His goal is to help traders
              become consistently profitable through practical education
              and real-world analysis.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}

export default About;