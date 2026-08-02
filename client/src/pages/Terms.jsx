import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Legal.css";

function Terms() {
  return (
    <>
      <Navbar />

      <main className="legal-page">
        <div className="legal-container">
          <h1>Terms & Conditions</h1>
          <p className="legal-updated">Last updated: July 18, 2026</p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using Mikayl Trades, you agree to these Terms &
            Conditions. If you do not agree with these terms, you should not
            use our services.
          </p>

          <h2>2. Our Services</h2>
          <p>
            Mikayl Trades provides trading-related educational content,
            mentorship, market insights, trading tools, AI-powered chart
            analysis, and other digital services described on our website.
            The availability and features of individual services may change
            over time.
          </p>

          <h2>3. Educational Purposes and Financial Risk</h2>
          <p>
            All information, AI-generated analysis, trading signals, market
            commentary, educational material, and other content provided by
            Mikayl Trades is intended for educational and informational
            purposes only. Nothing provided through our platform constitutes
            personalized financial, investment, legal, or tax advice.
          </p>

          <p>
            Trading financial markets involves substantial risk and may
            result in financial loss. Past performance and previous trading
            results do not guarantee future performance. Users are solely
            responsible for their own trading and financial decisions.
          </p>

          <h2>4. AI-Generated Analysis</h2>
          <p>
            AI-generated chart analysis may contain errors, inaccuracies, or
            incomplete information and should not be relied upon as the sole
            basis for a trading or investment decision. Users must exercise
            their own judgment and risk management.
          </p>

          <h2>5. User Accounts</h2>
          <p>
            You are responsible for maintaining accurate account information
            and protecting your login credentials. Accounts may not be shared,
            resold, or used to circumvent service or usage limits.
          </p>

          <h2>6. Plans and Usage Limits</h2>
          <p>
            Free and paid plans may be subject to daily usage limits and
            reasonable fair-use restrictions. Current plan features and
            applicable prices are displayed on our Pricing page.
          </p>

          <h2>7. Payments</h2>
          <p>
            Paid services must be paid for using an available payment method.
            Access to paid features may begin after successful payment
            confirmation. Prices and plan features may be updated for future
            purchases or renewals.
          </p>

          <h2>8. Prohibited Use</h2>
          <p>
            Users may not misuse the platform, attempt unauthorized access,
            interfere with our systems, automate abusive requests, circumvent
            usage limits, copy or resell protected services without
            authorization, or use the platform for unlawful purposes.
          </p>

          <h2>9. Intellectual Property</h2>
          <p>
            Website content, branding, educational materials, platform
            features, and proprietary trading frameworks associated with
            Mikayl Trades remain the property of their respective owners and
            may not be reproduced or commercially redistributed without
            permission.
          </p>

          <h2>10. Service Availability</h2>
          <p>
            We aim to provide reliable access but do not guarantee
            uninterrupted or error-free operation. Services may occasionally
            be unavailable because of maintenance, technical failures,
            third-party outages, AI provider capacity, or circumstances
            outside our reasonable control.
          </p>

          <h2>11. Limitation of Liability</h2>
          <p>
            To the extent permitted by applicable law, Mikayl Trades will not
            be responsible for trading losses or financial decisions made
            based on educational material, market information, signals, or
            AI-generated analysis provided through the platform.
          </p>

          <h2>12. Changes to These Terms</h2>
          <p>
            We may update these Terms & Conditions when necessary. Updated
            terms will be published on this page.
          </p>

          <h2>13. Contact</h2>
          <p>
            Questions regarding these terms may be sent to
            mikaylshaikh@gmail.com or +92 304 1647771.
          </p>

          <p>
            Office: Office M/7, Mashriq Centre, Street 6/A, Block 14,
            Gulshan-e-Iqbal, Karachi East, Pakistan.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Terms;