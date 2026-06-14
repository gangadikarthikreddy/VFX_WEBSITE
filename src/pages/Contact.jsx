import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import bgImage from "../assets/images/bg.png";

export default function Contact() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />

      <section
        className="contact-page"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <div className="contact-overlay"></div>

        <div className="contact-container">
          {/* LEFT SIDE */}

          <div className="contact-info">
            <span className="contact-tag">
              LET'S CREATE SOMETHING EPIC
            </span>

            <h1>
              Bring Your
              <br />
              Vision To Life
            </h1>

            <p>
              Whether you're producing a blockbuster film,
              game cinematic, commercial, or virtual production,
              our VFX artists are ready to transform your ideas
              into unforgettable visual experiences.
            </p>

            <div className="contact-details">
              <div>
                <h3>Studio Location</h3>

                <p>
                  VFX Studio Headquarters
                  <br />
                  Hyderabad, India
                </p>
              </div>

              <div>
                <h3>Email</h3>

                <p>hello@vfxstudio.com</p>
              </div>

              <div>
                <h3>Phone</h3>

                <p>+91 98765 43210</p>
              </div>

              <div>
                <h3>Working Hours</h3>

                <p>
                  Mon - Sat
                  <br />
                  09:00 AM - 07:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="contact-form-box">
            <h2>Start Your Project</h2>

            <form>
              <div className="contact-grid">
                <input
                  type="text"
                  placeholder="First Name"
                />

                <input
                  type="text"
                  placeholder="Last Name"
                />
              </div>

              <div className="contact-grid">
                <input
                  type="email"
                  placeholder="Email"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                />
              </div>

              <input
                type="text"
                placeholder="Company / Brand"
              />

              <h4>Project Type</h4>

              <div className="chips">
                <button type="button">VFX</button>
                <button type="button">CGI</button>
                <button type="button">Animation</button>
                <button type="button">Game Cinematic</button>
                <button type="button">Commercial</button>
              </div>

              <h4>Budget Range</h4>

              <div className="chips">
                <button type="button">$1k - $5k</button>
                <button type="button">$5k - $20k</button>
                <button type="button">$20k+</button>
              </div>

              <textarea
                rows="6"
                placeholder="Tell us about your project..."
              ></textarea>

              <button
                className="submit-btn"
                type="submit"
              >
                Send Inquiry →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MAP */}

      <section className="map-section">
        <div className="map-box">
          <h2>Our Creative Hub</h2>

          <iframe
            title="map"
            src="https://maps.google.com/maps?q=hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
          ></iframe>
        </div>
      </section>

      <Footer />
    </div>
  );
}