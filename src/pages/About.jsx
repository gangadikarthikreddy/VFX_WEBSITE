import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import img1 from "../assets/images/FIRE_PLACE.png";
import img2 from "../assets/images/JUNGLE_PLACE.png";
import img3 from "../assets/images/NEON_CITY.png";
import img4 from "../assets/images/SPACEWORLD.png";

const stages = [
  {
    number: "01",
    title: "Imagine",
    image: img1,
    text: "Every project begins with imagination. We transform ideas into visual concepts and cinematic possibilities.",
  },
  {
    number: "02",
    title: "Design",
    image: img2,
    text: "Our artists create environments, creatures, effects, and worlds that establish the visual language of each project.",
  },
  {
    number: "03",
    title: "Create",
    image: img3,
    text: "Using industry-leading tools such as Houdini, Unreal Engine, Maya, and Nuke, we bring concepts to life.",
  },
  {
    number: "04",
    title: "Deliver",
    image: img4,
    text: "From films and commercials to game cinematics, we deliver visuals that exceed expectations.",
  },
];

export default function About() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="about-hero">
        <p>OUR UNIVERSE</p>

        <h1>
          We Don't Just Create Effects.
          <br />
          We Build Entire Worlds.
        </h1>

        <span>
          A creative studio blending technology,
          storytelling and imagination.
        </span>
      </section>

      {/* Timeline */}
      <section className="about-timeline">
        {stages.map((stage, index) => (
          <div
            key={index}
            className={`about-row ${
              index % 2 !== 0 ? "reverse" : ""
            }`}
          >
            <div className="about-image">
              <img src={stage.image} alt="" />
            </div>

            <div className="about-content">
              <h3>{stage.number}</h3>

              <h2>{stage.title}</h2>

              <p>{stage.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div>
          <h2>150+</h2>
          <span>Projects</span>
        </div>

        <div>
          <h2>25+</h2>
          <span>Artists</span>
        </div>

        <div>
          <h2>10+</h2>
          <span>Countries</span>
        </div>

        <div>
          <h2>100M+</h2>
          <span>Views Generated</span>
        </div>
      </section>

      <Footer />
    </div>
  );
}