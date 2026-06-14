import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaBehance,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Glow */}
      <div className="footer-glow"></div>

      <div className="footer-container">

        {/* Left */}
        <div className="footer-brand">
          <h2>
            VFX<span>STUDIO</span>
          </h2>

          <p>
            Creating impossible worlds through
            Visual Effects, CGI, Animation,
            Motion Design and Virtual Production.
          </p>

          <div className="footer-socials">
            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              <FaYoutube />
            </a>

            <a href="#">
              <FaBehance />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h3>Navigation</h3>

          <a href="#">Home</a>
          <a href="#">Projects</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h3>Services</h3>

          <a href="#">CGI Production</a>
          <a href="#">Creature FX</a>
          <a href="#">Compositing</a>
          <a href="#">Motion Design</a>
          <a href="#">Virtual Production</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Let's Create Something Epic</h3>

          <p>hello@vfxstudio.com</p>

          <p>+91 123456789</p>

          <button>
            Start Your Project →
          </button>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 VFX Studio. All Rights Reserved.
      </div>
    </footer>
  );
}