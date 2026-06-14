import poster1 from "../assets/images/FIRE_PLACE.png";
import poster2 from "../assets/images/JUNGLE_PLACE.png";
import poster3 from "../assets/images/FROZEN_GAINT.png";
import poster4 from "../assets/images/NEON_CITY.png";
import poster5 from "../assets/images/MONSTER.png";
import poster6 from "../assets/images/SPACEWORLD.png";

const projects = [
  poster1,
  poster2,
  poster3,
  poster4,
  poster5,
  poster6,
];

export default function FeaturedProjects() {
  return (
    <section className="featured-section">
      <div className="featured-header">
        <h2>
          Powering Global Cinema, AAA Titles,
          <br />
          and World-Class Animation.
        </h2>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {[...projects, ...projects].map((image, index) => (
            <div className="poster-card" key={index}>
              <img src={image} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}