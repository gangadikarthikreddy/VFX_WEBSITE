import { motion } from "framer-motion";

import img1 from "../assets/images/FIRE_PLACE.png";
import img2 from "../assets/images/JUNGLE_PLACE.png";
import img3 from "../assets/images/FROZEN_GAINT.png";
import img4 from "../assets/images/NEON_CITY.png";
import img5 from "../assets/images/MONSTER.png";
import img6 from "../assets/images/SPACEWORLD.png";

const projects = [
  {
    title: "Neon City",
    category: "Environment Design",
    image: img4,
    desc: "A futuristic cyberpunk metropolis built entirely in CGI."
  },

  {
    title: "Frozen Giant",
    category: "Creature FX",
    image: img3,
    desc: "Photoreal creature creation with advanced simulation."
  },

  {
    title: "Burning Kingdom",
    category: "VFX Compositing",
    image: img1,
    desc: "Large scale destruction and fire simulations."
  },

  {
    title: "Lost Jungle",
    category: "World Building",
    image: img2,
    desc: "Procedural environments and digital ecosystems."
  },

  {
    title: "Dark Titan",
    category: "Character FX",
    image: img5,
    desc: "Realtime cinematic creature rendering."
  },

  {
    title: "Beyond Space",
    category: "Space Environments",
    image: img6,
    desc: "Epic galactic worlds and sci-fi landscapes."
  }
];

export default function WorkShowcase() {
  return (
    <section className="work-section">

      <div className="work-header">

        <p>OUR PORTFOLIO</p>

        <h1>
          Crafting Worlds Beyond
          <br />
          Imagination
        </h1>

        <span>
          Explore our latest VFX, CGI and
          animation projects.
        </span>

      </div>

      <div className="work-grid">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="work-card"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.15
            }}
            viewport={{ once: true }}
          >
            <img
              src={project.image}
              alt={project.title}
            />

            <div className="work-overlay">
              <h3>{project.title}</h3>

              <p>{project.category}</p>

              <span>{project.desc}</span>
            </div>
          </motion.div>
        ))}

      </div>

    </section>
  );
}