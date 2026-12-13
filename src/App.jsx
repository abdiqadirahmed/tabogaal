import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/pages/Navbar.jsx";
import Hero from "./components/pages/Hero.jsx";
import Features from "./components/pages/Features.jsx";
import MissionVision from "./components/pages/MissionVision.jsx";
import Gallery from "./components/pages/Gallery.jsx";
import FAQ from "./components/pages/FAQ.jsx";
import Footer from "./components/pages/Footer.jsx";
import SpiralLoader from "./components/pages/SpiralLoader.jsx";

const Contact = lazy(() => import("./components/pages/Contact.jsx"));
const Dashboard = lazy(() => import("./components/pages/Dashboard.jsx"));
const SparklesLogo = lazy(() => import("./components/pages/SparklesLogo.jsx"));
const Earth = lazy(() => import("./components/pages/Earth.jsx"));

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <SpiralLoader />
    </div>
  );
}

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <MissionVision />
      <Gallery />
      <Suspense fallback={<div className="h-screen bg-black" />}>
        <SparklesLogo />
      </Suspense>
      <FAQ />
      <Suspense fallback={<div className="h-[350px]" />}>
        <Earth />
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollHandler />
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#1a1d18] via-black to-black text-[#e6e1d7]">
        <Navbar />

        <main className="flex-grow">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
