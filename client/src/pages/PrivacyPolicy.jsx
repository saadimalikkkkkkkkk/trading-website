import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Legal.css";

function PrivacyPolicy() {
  return (
    <>
      <Navbar />

      <main className="legal-page">
        <div className="legal-container">
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated: July 18, 2026</p>

          <h2>1. Introduction</h2>
          <p>
            Mikayl Trades respects your privacy and is committed to protecting
            the personal information you provide when using our website,
            services, and digital products.
          </p>

          <h2>2. Information We Collect</h2>
          <p>
            We may collect information that you provide directly to us,
            including your name, email address, account information, contact
            details, and information necessary to provide our services.
          </p>

          <h2>3. Account Information</h2>
          <p>
            When you create an account, we may process information required
            for authentication, account management, subscription status,
            service usage, and customer support.
          </p>

          <h2>4. Payment Information</h2>
          <p>
            Payments may be processed through third-party payment service
            providers. Mikayl Trades does not directly store your complete
            debit or credit card details. Payment providers may process your
            information according to their own privacy and security policies.
          </p>

          <h2>5. How We Use Your Information</h2>
          <p>
            We may use your information to provide and maintain our services,
            manage user accounts, process purchases, manage subscriptions,
            enforce service limits, provide customer support, improve our
            platform, prevent misuse, and communicate important service
            information.
          </p>

          <h2>6. Uploaded Trading Charts</h2>
          <p>
            Users may upload trading chart images for AI-powered analysis.
            Uploaded content may be temporarily processed by our systems and
            third-party technology providers where necessary to provide the
            requested analysis. Users should not upload sensitive personal or
            confidential information within chart images.
          </p>

          <h2>7. Cookies and Technical Information</h2>
          <p>
            Our website and service providers may use cookies and similar
            technologies to support authentication, security, functionality,
            analytics, and user experience.
          </p>

          <h2>8. Third-Party Services</h2>
          <p>
            We may use third-party services for website hosting,
            authentication, artificial intelligence, payment processing, and
            other technical operations. Information may be processed by these
            providers where required to deliver our services.
          </p>

          <h2>9. Data Security</h2>
          <p>
            We take reasonable technical and organizational measures to
            protect information under our control. However, no internet-based
            system can guarantee absolute security.
          </p>

          <h2>10. Your Responsibilities</h2>
          <p>
            You are responsible for maintaining the confidentiality of your
            account credentials and for notifying us if you believe your
            account has been accessed without authorization.
          </p>

          <h2>11. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any updated
            version will be published on this page with a revised effective
            date.
          </p>

          <h2>12. Contact Us</h2>
          <p>
            For privacy-related questions, contact Mikayl Trades at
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

export default PrivacyPolicy;