import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import card1 from "../assets/images/FIRE_PLACE.png";
import card2 from "../assets/images/JUNGLE_PLACE.png";
import card3 from "../assets/images/FROZEN_GAINT.png";
import card4 from "../assets/images/NEON_CITY.png";
import card5 from "../assets/images/MONSTER.png";
import card6 from "../assets/images/SPACEWORLD.png";

const cards = [card1, card2, card3, card4, card5, card6];

export default function HeroCards() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % cards.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  const getCardStyle = (index) => {
    let diff = index - active;

    if (diff > cards.length / 2) diff -= cards.length;
    if (diff < -cards.length / 2) diff += cards.length;

    const positions = {
      "-3": {
        x: -420,
        rotateY: 70,
        scale: 0.65,
        opacity: 0.35,
        zIndex: 1,
      },
      "-2": {
        x: -280,
        rotateY: 50,
        scale: 0.8,
        opacity: 0.6,
        zIndex: 2,
      },
      "-1": {
        x: -140,
        rotateY: 25,
        scale: 0.95,
        opacity: 0.9,
        zIndex: 3,
      },
      "0": {
        x: 0,
        rotateY: 0,
        scale: 1.15,
        opacity: 1,
        zIndex: 10,
      },
      "1": {
        x: 140,
        rotateY: -25,
        scale: 0.95,
        opacity: 0.9,
        zIndex: 3,
      },
      "2": {
        x: 280,
        rotateY: -50,
        scale: 0.8,
        opacity: 0.6,
        zIndex: 2,
      },
      "3": {
        x: 420,
        rotateY: -70,
        scale: 0.65,
        opacity: 0.35,
        zIndex: 1,
      },
    };

    return positions[diff] || positions["3"];
  };

  return (
    <div className="carousel-wrapper">
      {cards.map((card, index) => {
        const style = getCardStyle(index);

        return (
          <motion.div
            key={index}
            className={`carousel-card ${
              index === active ? "active-card" : ""
            }`}
            animate={{
              x: style.x,
              rotateY: style.rotateY,
              scale: style.scale,
              opacity: style.opacity,
            }}
            transition={{
              duration: 0.8,
              ease: "easeInOut",
            }}
            style={{
              zIndex: style.zIndex,
            }}
          >
            <img
              src={card}
              alt={`Card ${index + 1}`}
              className="carousel-image"
            />
          </motion.div>
        );
      })}
    </div>
  );
}