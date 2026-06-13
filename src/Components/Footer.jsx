import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
} from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">
          <h2>Lakeview cafe</h2>
          <p>Luxury dining with unforgettable moments.</p>
        </div>

        <div className="footer-box">
          <h2>Contact</h2>
          <p><FaMapMarkerAlt /> Mumbai, India</p>
<p><FaPhone /> +91 98765 43210</p>
<p><FaEnvelope /> hello@lakeviewcafe.com</p>
        </div>

        <div className="footer-box">
          <h2>Hours</h2>
          <p>Mon - Fri : 10 AM - 11 PM</p>
          <p>Sat - Sun : 9 AM - 12 AM</p>
        </div>

<div className="footer-box">
  <h2>Lakeview cafe</h2>
  <p>Luxury dining with unforgettable moments.</p>

  <div className="socials">
    <FaInstagram />
    <FaFacebookF />
    <FaTwitter />
  </div>
</div>

      </div>

      <div className="footer-bottom">
        © 2026 Lakeview cafe. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;