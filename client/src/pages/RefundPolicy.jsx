import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Legal.css";

function RefundPolicy() {
  return (
    <>
      <Navbar />

      <main className="legal-page">
        <div className="legal-container">
          <h1>Refund & Cancellation Policy</h1>
          <p className="legal-updated">Last updated: July 18, 2026</p>

          <h2>1. Digital Services</h2>
          <p>
            Mikayl Trades provides digital services, including AI-powered
            chart analysis, trading education, mentorship, market insights,
            and other online services.
          </p>

          <h2>2. Refund Requests</h2>
          <p>
            If you experience a billing error, duplicate charge, or are
            unable to access a paid service due to a technical issue on our
            side, please contact us within 7 days of the transaction. We will
            review eligible refund requests individually.
          </p>

          <h2>3. Services Already Used</h2>
          <p>
            Refunds may not be available for digital services that have
            already been substantially used, delivered, consumed, or
            completed, except where required by applicable law or where the
            service was materially defective.
          </p>

          <h2>4. Subscription Cancellation</h2>
          <p>
            Where recurring subscriptions are offered, customers may request
            cancellation of future renewals. Cancellation prevents future
            charges but does not automatically refund a billing period that
            has already started.
          </p>

          <h2>5. Trading Results</h2>
          <p>
            Refunds will not be issued solely because a user experiences a
            trading loss or does not achieve a particular financial outcome.
            Mikayl Trades does not guarantee trading profits or specific
            financial results.
          </p>

          <h2>6. Processing Approved Refunds</h2>
          <p>
            Approved refunds will generally be returned through the original
            payment method where possible. Processing times may depend on the
            payment provider and the customer's financial institution.
          </p>

          <h2>7. Requesting a Refund</h2>
          <p>
            To request a refund or report a payment issue, contact us at
            mikaylshaikh@gmail.com or +92 304 1647771 and provide your name,
            account email, transaction details, and reason for the request.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default RefundPolicy;