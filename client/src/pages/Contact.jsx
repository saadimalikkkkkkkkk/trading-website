import "./Contact.css";
import Navbar from "../components/Navbar";
import {
  FaWhatsapp,
  FaDiscord,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact-page">
        <h1>Get In Touch</h1>

        <p className="contact-subtitle">
          Connect directly with the Founder of Mikayl Trades or join our
          growing trading community.
        </p>

        <div className="contact-container">

          {/* Mikayl */}

          <div className="contact-card">
            <h2>Mikayl Shahid</h2>
            <h3>Founder & Lead Trader</h3>

            <a
              href="https://instagram.com/mikayltrades_"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram /> Instagram
            </a>

            <a
              href="https://wa.me/923392297771"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </div>

        </div>

        <div className="community-section">
          <h2>Join Our Community</h2>

          <div className="community-buttons">

            <div className="community-item">
              <a
                href="https://discord.gg/HGzQexUQZp"
                target="_blank"
                rel="noreferrer"
                className="community-icon"
              >
                <FaDiscord />
              </a>
              <p></p>
            </div>

            <div className="community-item">
              <a
                href="https://whatsapp.com/channel/0029VbDavwuCRs1p9SDBVi1r"
                target="_blank"
                rel="noreferrer"
                className="community-icon"
              >
                <FaWhatsapp />
              </a>
              <p></p>
            </div>

            <div className="community-item">
              <a
                href="https://www.youtube.com/@mikayltrades"
                target="_blank"
                rel="noreferrer"
                className="community-icon"
              >
                <FaYoutube />
              </a>
              <p></p>
            </div>

          </div>
        </div>

      </section>
    </>
  );
}

export default Contact;