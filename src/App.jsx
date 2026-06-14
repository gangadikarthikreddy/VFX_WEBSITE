import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import IntroSequence from "./components/IntroSequence";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 7000);

    return () => clearTimeout(timer);
  }, []);

  // Show intro only once when app loads
  if (showIntro) {
    return <IntroSequence />;
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<Work />} />
      <Route path="/services" element={<Services />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;