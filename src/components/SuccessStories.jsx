import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Blockbuster Film Production",
    subtitle: "Hollywood-Level Visual Effects",
    text: "From destruction simulations to cinematic compositing, we help studios create unforgettable movie experiences that captivate global audiences.",
    stat: "120+ Films Delivered",
  },
  {
    title: "AAA Game Cinematics",
    subtitle: "Real-Time & Pre-Rendered Sequences",
    text: "Our team crafts immersive cinematics, character animation, and visual storytelling for next-generation gaming experiences.",
    stat: "50+ Game Projects",
  },
  {
    title: "Sci-Fi World Building",
    subtitle: "Environment & Concept Design",
    text: "We design futuristic cities, alien worlds, and large-scale environments that transform imagination into reality.",
    stat: "300+ Environments Created",
  },
];

export default function SuccessStories() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="success-section">
      <h2 className="success-heading">
        Creating Visual Experiences
        <br />
        That Leave A Lasting Impact
      </h2>

      <div className="success-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8 }}
            className="success-content"
          >
            <div className="success-left">
              <div className="success-stat">
                {slides[active].stat}
              </div>
            </div>

            <div className="success-right">
              <p className="success-subtitle">
                {slides[active].subtitle}
              </p>

              <h3 className="success-title">
                {slides[active].title}
              </h3>

              <p className="success-text">
                {slides[active].text}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${
                active === index ? "active-dot" : ""
              }`}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}