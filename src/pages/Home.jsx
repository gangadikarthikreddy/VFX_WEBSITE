import Navbar from "../components/Navbar";
import HeroCards from "../components/HeroCards";
import Stats from "../components/Stats";
import FeaturedProjects from "../components/FeaturedProjects";
import SuccessStories from "../components/SuccessStories";
import Footer from "../components/Footer";

import VFXGrid from "../components/VFXGrid";

import bgImage from "../assets/images/bg.png";

export default function Home() {
    return (
      <div>
    <section
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />

      <div className="relative z-10">
        <Navbar />

        <div
          className="
          max-w-[1600px]
          mx-auto
          min-h-screen
          flex
          flex-col
          lg:flex-row
          items-center
          justify-between
          px-6
          lg:px-12
          pt-32
          pb-10
        "
        >
          {/* LEFT */}
          <div className="w-full lg:w-[40%] text-center lg:text-left">
            <p className="text-cyan-400 tracking-[6px] uppercase text-sm mb-6">
              Award Winning Studio
            </p>

            <h1
              className="
              text-white
              font-black
              leading-none
              text-5xl
              md:text-7xl
              xl:text-8xl
            "
            >
              Bringing
              <br />
              Impossible
              <br />
              Worlds To Life
            </h1>

            <p
              className="
              mt-8
              text-gray-300
              text-lg
              max-w-lg
              mx-auto
              lg:mx-0
            "
            >
              We craft stunning VFX, CGI and Motion Design
              for films, games and global brands.
            </p>

            <div
              className="
              flex
              flex-wrap
              justify-center
              lg:justify-start
              gap-4
              mt-10
            "
            >
              <button
                className="
                px-8
                py-4
                rounded-full
                bg-gradient-to-r
                from-blue-500
                to-purple-600
                font-semibold
                hover:scale-105
                transition
              "
              >
                View Showreel
              </button>

              <button
                className="
                px-8
                py-4
                rounded-full
                border
                border-white/30
                hover:bg-white/10
                transition
              "
              >
                Start Project
              </button>
            </div>

            <Stats />
          </div>

          {/* RIGHT */}
          <div className="w-full lg:w-[60%] mt-20 lg:mt-0">
            <HeroCards />
          </div>
        </div>
      </div>
      </section>
            <FeaturedProjects />
            <SuccessStories />
            <VFXGrid />
            <Footer />
      </div>  
  );
}