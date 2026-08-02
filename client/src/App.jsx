import "./App.css";
import Navbar from "./components/Navbar";
import Markets from "./pages/Markets";
import logo from "./assets/images/logo.png";
import { Link } from "react-router-dom";
import funded1 from "./assets/images/funded 1.png";
import funded2 from "./assets/images/funded 2.jpeg";
import funded3 from "./assets/images/funded 3.jpeg";
import funded4 from "./assets/images/funded 4.png";
import funded5 from "./assets/images/funded 5.jpg";
import funded6 from "./assets/images/funded 6.jpg";
import review1 from "./assets/images/Review1.jpeg";
import review2 from "./assets/images/Review2.jpeg";
import review3 from "./assets/images/Review3.jpeg";
import review4 from "./assets/images/Review4.jpeg";
import review5 from "./assets/images/Review5.jpeg";
import review6 from "./assets/images/Review6.jpeg";
import review7 from "./assets/images/Review7.jpeg";
import review8 from "./assets/images/Review8.jpeg";
import review9 from "./assets/images/Review9.jpeg";
import review10 from "./assets/images/Review10.jpeg";
import review11 from "./assets/images/Review11.jpeg";
import withdraw from "./assets/videos/withdraw.mp4";
import withdrawThumbnail from "./assets/images/thumbnail.png";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">

        <img
          src={logo}
          alt="Mikayl Trades Logo"
          className="hero-logo"
        />

        <h1>Trade Smarter.</h1>

        <p>
          The all-in-one platform for traders to learn, journal,
          analyze, and improve every trade.
        </p>

        <div className="hero-buttons">

  <Link to="/register">
    <button className="hero-btn">
      Get Started
    </button>
  </Link>

  <a href="#funded-achievements">
    <button className="secondary-btn">
      Learn More
    </button>
  </a>

</div>

      </section>

      {/* Statistics */}

      <section className="stats">

        <div className="stat">
          <h2>1000+</h2>
          <p>Active Traders</p>
        </div>

        <div className="stat">
          <h2>20,000+</h2>
          <p>Trades Logged</p>
        </div>

        <div className="stat">
          <h2>95%</h2>
          <p>Success Rate</p>
        </div>

      </section>

      {/* Features */}

      <section className="features">

        <h1>Why Choose Mikayl Trades?</h1>

        <div className="feature-grid">

          <div className="feature-card">
            <h2>📈 Live Market Analysis</h2>
            <p>Stay ahead with real-time market insights.</p>
          </div>

          <div className="feature-card">
            <h2>📚 Trading Education</h2>
            <p>Master trading with easy-to-follow lessons.</p>
          </div>

          <div className="feature-card">
            <h2>📝 Trade Journal</h2>
            <p>Track every trade and improve your strategy.</p>
          </div>

        </div>

      </section>
      {/* Liquidity Precision Theory */}

<section className="lpt-section">
  <h2>Liquidity Precision Theory (LPT)</h2>

  <p className="lpt-subtitle">
    The proprietary trading framework developed by Mikayl Shahid.
  </p>

  <p className="lpt-description">
    Liquidity Precision Theory (LPT) is a proprietary trading framework
    developed by Mikayl Shahid. It combines liquidity, market structure,
    and precision execution to identify high-probability trade
    opportunities. Rather than relying on indicators, LPT teaches traders
    to understand institutional price movement, develop consistency, and
    execute with confidence. Every concept within LPT is designed to
    simplify decision-making while maintaining strict risk management and
    consistency across all market conditions.
  </p>

  <div className="lpt-grid">

    <div className="lpt-card">
      <div className="lpt-icon">💧</div>
      <h3>Liquidity Mapping</h3>
      <p>
        Identify where liquidity rests and anticipate institutional
        market movements before they occur.
      </p>
    </div>

    <div className="lpt-card">
      <div className="lpt-icon">📈</div>
      <h3>Market Structure</h3>
      <p>
        Understand trend continuation, reversals, and structural shifts
        with confidence.
      </p>
    </div>

    <div className="lpt-card">
      <div className="lpt-icon">🎯</div>
      <h3>Precision Execution</h3>
      <p>
        Learn refined entries, disciplined risk management, and
        high-probability trade execution.
      </p>
    </div>

  </div>
</section>

            {/* Funded Trading Achievements */}

      <section
  id="funded-achievements"
  className="funded-section"
>

        <h2>Funded Trading Achievements</h2>

        <p>
          A showcase of funded trading accounts earned through
          consistency, discipline, and professional risk management.
        </p>

        <div className="funded-grid">

          <img src={funded1} alt="Funded Account 1" />
          <img src={funded2} alt="Funded Account 2" />
          <img src={funded3} alt="Funded Account 3" />
          <img src={funded4} alt="Funded Account 4" />
          <img src={funded5} alt="Funded Account 5" />
          <img src={funded6} alt="Funded Account 6" />

        </div>

      </section>

      {/* Student Success Stories */}

      <section className="reviews-section">

        <h2>Student Success Stories</h2>

        <p>
          See what our students have achieved through dedication,
          discipline, and the guidance provided by Mikayl Trades.
        </p>

        <div className="reviews-grid">

  <img src={review1} alt="Student Review 1" />
  <img src={review2} alt="Student Review 2" />
  <img src={review3} alt="Student Review 3" />
  <img src={review4} alt="Student Review 4" />
  <img src={review5} alt="Student Review 5" />
  <img src={review6} alt="Student Review 6" />
  <img src={review7} alt="Student Review 7" />
  <img src={review8} alt="Student Review 8" />
  <img src={review9} alt="Student Review 9" />
  <img src={review10} alt="Student Review 10" />
  <img src={review11} alt="Student Review 11" />

  <div className="more-reviews-card">
    <h2>📈 And Many More!!</h2>
    <p>
      Hundreds of traders have trusted Mikayl Trades to improve their
      consistency and achieve funded accounts. More success stories are
      being added regularly.
    </p>
  </div>

</div>

      </section>

<section className="testimonials-section">

  <h2>What Our Clients Say</h2>

  <p>
    Hear directly from traders who have joined the Mikayl Trades community.
  </p>

  <div className="testimonials-grid">

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <h4>Ahmed K.</h4>
      <p>
        "Best mentorship I've joined. I finally became
        consistent after months of struggling."
      </p>
    </div>

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <h4>Ali M.</h4>
      <p>
        "The live sessions and market analysis completely
        changed how I approach trading."
      </p>
    </div>

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <h4>Usman A.</h4>
      <p>
        "Professional guidance, amazing support and
        excellent signals. Highly recommended!"
      </p>
    </div>

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <h4>Hassan R.</h4>
      <p>
        "The private mentorship was worth every penny.
        I learned proper risk management."
      </p>
    </div>

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <h4>Bilal S.</h4>
      <p>
        "I passed my challenge on the first attempt after
        following the strategy."
      </p>
    </div>

    <div className="testimonial-card">
      <h3>⭐⭐⭐⭐⭐</h3>
      <h4>Hamza T.</h4>
      <p>
        "Clear explanations, patient mentoring and a
        fantastic trading community."
      </p>
    </div>

  </div>

      </section>

      <section className="learn-section">

        <h2>Learn. Trade. Succeed.</h2>

        <p className="learn-subtitle">
          Watch educational videos, trading insights, and real student success stories from the Mikayl Trades community.
        </p>

        <div className="video-grid">

          <div className="video-card">

            <video
  controls
  preload="metadata"
  playsInline
  poster={withdrawThumbnail}
>
  <source src={withdraw} type="video/mp4" />
</video>

            <h3>$1,400 Student Withdrawal</h3>

          </div>

        </div>

      </section>

<Footer />
   </>
  );
}

export default App;
    