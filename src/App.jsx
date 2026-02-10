import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/pages/Navbar.jsx";
import Hero from "./components/pages/Hero.jsx";
import Features from './components/pages/Features.jsx';
import About from "./components/pages/About.jsx";
import Team from "./components/pages/Team.jsx";
import Trusted from "./components/pages/Trusted.jsx";
import Experience from "./components/pages/Experience.jsx";
import Contact from "./components/pages/Contact.jsx";
import Testmonials from "./components/pages/Testmonials.jsx";
import SpiralLoader from "./components/pages/SpiralLoader.jsx";
import Earth from "./components/pages/Earth.jsx";
import FAQ from "./components/pages/FAQ.jsx";
import Footer from "./components/pages/Footer.jsx";

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Testmonials />
      <FAQ />
      <Earth/>
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-[#1a1d18] via-black to-black">
        <SpiralLoader />
      </div>
    );
  }

  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#1a1d18] via-black to-black text-[#e6e1d7]">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
