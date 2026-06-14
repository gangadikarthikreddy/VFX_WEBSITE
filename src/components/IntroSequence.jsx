import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroSequence() {
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLogo(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      <AnimatePresence mode="wait">
        {!showLogo ? (
          <motion.div
            key="black"
            className="w-full h-full bg-black"
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        ) : (
          <motion.div
            key="logo"
            className="w-full h-full flex items-center justify-center bg-black px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{
                scale: 0.7,
                opacity: 0,
                filter: "blur(20px)"
              }}
              animate={{
                scale: 1,
                opacity: 1,
                filter: "blur(0px)"
              }}
              transition={{
                duration: 1.5,
                ease: "easeOut"
              }}
            >
              <h1 className="font-black tracking-tight text-center leading-none">

                <span
                  className="
                  block
                  text-white
                  text-5xl
                  sm:text-6xl
                  md:text-7xl
                  lg:text-8xl
                  xl:text-[9rem]
                  "
                >
                  VFX
                </span>

                <span
                  className="
                  block
                  bg-linear-to-r
                  from-purple-500
                  via-blue-400
                  to-purple-700
                  text-transparent
                  bg-clip-text
                  text-5xl
                  sm:text-6xl
                  md:text-7xl
                  lg:text-8xl
                  xl:text-[9rem]
                  "
                >
                  Studio
                </span>

              </h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}