import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Legal.css";

function ServiceDelivery() {
  return (
    <>
      <Navbar />

      <main className="legal-page">
        <div className="legal-container">
          <h1>Service Delivery Policy</h1>
          <p className="legal-updated">Last updated: July 18, 2026</p>

          <h2>1. Digital Services</h2>
          <p>
            Mikayl Trades primarily provides digital and online services.
            Unless explicitly stated otherwise, no physical products are
            shipped to customers.
          </p>

          <h2>2. AI Chart Analysis</h2>
          <p>
            AI chart analysis is delivered electronically through the
            Mikayl Trades website after an eligible user uploads a supported
            trading chart and submits an analysis request.
          </p>

          <h2>3. Paid Plan Activation</h2>
          <p>
            Access to paid digital features is generally activated after
            successful payment confirmation. In some cases, payment
            verification or technical processing may cause a short delay.
          </p>

          <h2>4. Online Classes</h2>
          <p>
            Details for scheduled online classes, including relevant access
            information and timing, will be communicated electronically to
            eligible customers.
          </p>

          <h2>5. Private Mentorship</h2>
          <p>
            Private mentorship sessions are arranged with customers through
            available communication channels. Scheduling may depend on mentor
            availability and mutual agreement.
          </p>

          <h2>6. Trading Signals and Market Information</h2>
          <p>
            Where included in a purchased service, trading-related
            information may be delivered through the communication channels
            specified for that service.
          </p>

          <h2>7. Service Availability</h2>
          <p>
            Digital services may occasionally be delayed or temporarily
            unavailable because of maintenance, technical problems,
            third-party service interruptions, or circumstances beyond our
            reasonable control.
          </p>

          <h2>8. Delivery Issues</h2>
          <p>
            If you have successfully paid for a service but have not received
            access within a reasonable period, contact us at
            mikaylshaikh@gmail.com or +92 304 1647771 for assistance.
          </p>

          <h2>9. Business Contact Information</h2>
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

export default ServiceDelivery;