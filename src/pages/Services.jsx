import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    title: "CGI Production",
    icon: "🎬",
    description:
      "Photorealistic CGI environments, products, and cinematic sequences for films, commercials, and digital campaigns.",
  },
  {
    title: "Visual Effects",
    icon: "✨",
    description:
      "Advanced compositing, explosions, destruction, weather simulations, and cinematic VFX pipelines.",
  },
  {
    title: "Creature FX",
    icon: "👾",
    description:
      "Digital creatures, character animation, facial rigs, and realistic simulation workflows.",
  },
  {
    title: "Environment Design",
    icon: "🌌",
    description:
      "Sci-fi cities, fantasy worlds, futuristic architecture, and large-scale digital environments.",
  },
  {
    title: "Motion Graphics",
    icon: "⚡",
    description:
      "Broadcast graphics, title sequences, social media visuals, and premium motion design.",
  },
  {
    title: "Virtual Production",
    icon: "📷",
    description:
      "LED wall workflows, Unreal Engine integration, real-time rendering, and virtual sets.",
  },
];

export default function Services() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />

      <section className="services-page">
        <div className="services-header">
          <p>WHAT WE DO</p>

          <h1>
            Premium VFX &
            <br />
            Creative Services
          </h1>

          <span>
            Bringing imagination to life through
            cutting-edge visual effects and digital production.
          </span>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}