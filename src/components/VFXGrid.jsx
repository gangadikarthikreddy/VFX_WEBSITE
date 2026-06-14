const cards = [
  {
    title: "CGI",
    icon: "🎬",
    desc: "Photorealistic CGI for films and commercials.",
  },
  {
    title: "FX SIM",
    icon: "🔥",
    desc: "Fire, smoke, destruction and fluid simulations.",
  },
  {
    title: "COMPOSITING",
    icon: "✨",
    desc: "Seamless integration of live action and VFX.",
  },
  {
    title: "CREATURE FX",
    icon: "👾",
    desc: "Creature animation and digital characters.",
  },
  {
    title: "ENVIRONMENT",
    icon: "🌌",
    desc: "Sci-fi cities and cinematic world building.",
  },
  {
    title: "MOTION",
    icon: "⚡",
    desc: "High-end motion graphics and title sequences.",
  },
  {
    title: "GAME CINEMATICS",
    icon: "🎮",
    desc: "AAA-quality trailers and cutscenes.",
  },
  {
    title: "VIRTUAL PROD",
    icon: "📷",
    desc: "LED wall and real-time production workflows.",
  },
  {
    title: "AI VFX",
    icon: "🤖",
    desc: "Next-generation AI assisted visual effects.",
  },
];

export default function VFXGrid() {
  return (
    <section className="vfx-grid-section">
      <h2 className="vfx-grid-title">
        MAGIC IN THE WORKS
      </h2>

      <div className="vfx-grid">
        {cards.map((card, index) => (
          <div className="flip-card" key={index}>
            <div className="flip-inner">
              {/* Front */}
              <div className="flip-front">
                <div className="vfx-icon">
                  {card.icon}
                </div>

                <h3>{card.title}</h3>
              </div>

              {/* Back */}
              <div className="flip-back">
                <h3>{card.title}</h3>

                <p>{card.desc}</p>

                <span>View Expertise</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}