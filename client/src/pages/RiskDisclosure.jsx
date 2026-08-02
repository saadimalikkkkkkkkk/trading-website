import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Legal.css";

function RiskDisclosure() {
  return (
    <>
      <Navbar />

      <main className="legal-page">
        <div className="legal-container">
          <h1>Trading Risk Disclosure</h1>
          <p className="legal-updated">Last updated: July 18, 2026</p>

          <h2>1. General Risk Warning</h2>
          <p>
            Trading and investing in financial markets involves significant
            risk. The value of financial instruments may rise or fall, and
            traders may lose some or all of the capital committed to a trade.
            You should only trade with funds you can afford to lose.
          </p>

          <h2>2. Educational and Informational Purposes</h2>
          <p>
            Content provided by Mikayl Trades, including educational
            materials, market commentary, trading concepts, mentorship,
            signals, chart analysis, and AI-generated analysis, is provided
            for educational and informational purposes.
          </p>

          <p>
            Nothing provided by Mikayl Trades should be interpreted as a
            guarantee of profit or a guarantee that any particular trade,
            strategy, or market analysis will produce a specific financial
            result.
          </p>

          <h2>3. AI-Generated Chart Analysis</h2>
          <p>
            Liquidity Precision AI uses artificial intelligence to analyze
            chart images and provide observations relating to market
            structure, liquidity, potential entries, stop-loss levels,
            take-profit levels, risk-to-reward ratios, and other trading
            concepts.
          </p>

          <p>
            Artificial intelligence can make mistakes. AI-generated analysis
            may be inaccurate, incomplete, delayed, or based on an incorrect
            interpretation of the uploaded chart. AI output should not be
            relied upon as the sole basis for making a trading or investment
            decision.
          </p>

          <h2>4. Trading Signals</h2>
          <p>
            Any trading signals, trade ideas, suggested entry points,
            stop-loss levels, take-profit levels, or market observations
            provided through Mikayl Trades involve risk and do not guarantee
            that a trade will be profitable.
          </p>

          <p>
            Market conditions can change rapidly, and actual execution prices
            and outcomes may differ from any information originally provided.
          </p>

          <h2>5. No Guaranteed Results</h2>
          <p>
            Mikayl Trades does not guarantee profits, successful trades,
            funded trading accounts, investment returns, or any other
            financial outcome.
          </p>

          <p>
            Testimonials, funded account achievements, student experiences,
            historical results, and examples displayed on our website
            represent individual experiences or past events and should not be
            interpreted as typical or guaranteed future results.
          </p>

          <h2>6. Past Performance</h2>
          <p>
            Past performance is not necessarily indicative of future results.
            Strategies or approaches that performed successfully under
            previous market conditions may perform differently in the future.
          </p>

          <h2>7. Leverage and Margin Risk</h2>
          <p>
            Trading leveraged financial products can significantly increase
            both potential gains and potential losses. Small market movements
            may result in substantial losses when leverage is used.
          </p>

          <p>
            Users are responsible for understanding the risks associated with
            leverage, margin requirements, liquidation, and the financial
            instruments they choose to trade.
          </p>

          <h2>8. User Responsibility</h2>
          <p>
            Every user is solely responsible for evaluating their own
            financial circumstances, risk tolerance, trading knowledge, and
            decisions before participating in financial markets.
          </p>

          <p>
            Users should independently evaluate information provided through
            Mikayl Trades and should seek advice from an appropriately
            qualified professional where necessary.
          </p>

          <h2>9. Technical and Third-Party Risks</h2>
          <p>
            Online trading and digital services may be affected by internet
            interruptions, platform outages, delayed data, software errors,
            third-party service failures, artificial intelligence service
            interruptions, and other technical problems.
          </p>

          <p>
            Mikayl Trades cannot guarantee that its website, AI services, or
            third-party services will always be available without
            interruption.
          </p>

          <h2>10. No Liability for Trading Decisions</h2>
          <p>
            To the extent permitted by applicable law, Mikayl Trades and its
            owners, operators, mentors, and service providers are not
            responsible for financial losses resulting from trading or
            investment decisions made by users based on information,
            education, signals, market commentary, or AI-generated analysis
            obtained through the platform.
          </p>

          <h2>11. Acceptance of Risk</h2>
          <p>
            By using Mikayl Trades and its trading-related services, you
            acknowledge that you understand that financial trading involves
            risk and that you remain responsible for your own trading
            decisions and risk management.
          </p>

          <h2>12. Contact Information</h2>
          <p>
            If you have questions regarding this Risk Disclosure, contact:
          </p>

          <p>
            Mikayl Trades<br />
            Office M/7, Mashriq Centre, Street 6/A, Block 14,<br />
            Gulshan-e-Iqbal, Karachi East, Pakistan.<br />
            Email: mikaylshaikh@gmail.com<br />
            Phone: +92 304 1647771
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default RiskDisclosure;