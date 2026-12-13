"use client";
import React, { useEffect, useRef } from "react";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const people = [
  {
    id: 1,
    name: "Abdiqadir Ahmed",
    designation: "Founder & Software Engineer",
    image: "/heyy.png",
  },
  {
    id: 2,
    name: "Product Strategy",
    designation: "Digital Acceleration",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 3,
    name: "Data & AI",
    designation: "Intelligent Automation",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Design Systems",
    designation: "UI / UX Engineering",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=60",
  },
];

const colors = {
  50: "#f8f7f5",
  100: "#e6e1d7",
  200: "#c8b4a0",
  300: "#a89080",
  400: "#8a7060",
  500: "#6b5545",
  600: "#544237",
  700: "#3c4237",
  800: "#2a2e26",
  900: "#1a1d18",
};

export default function MinimalHero() {
  const gradientRef = useRef(null);

  useEffect(() => {
    const words = Array.from(document.querySelectorAll(".word"));
    const timeouts = [];

    words.forEach((word) => {
      const delay = parseInt(word.getAttribute("data-delay") || "0", 10);
      const id = setTimeout(() => {
        word.style.animation = "word-appear 0.8s ease-out forwards";
      }, delay);
      timeouts.push(id);
    });

    const gradient = gradientRef.current;

    function onMouseMove(e) {
      if (gradient) {
        gradient.style.left = e.clientX - 192 + "px";
        gradient.style.top = e.clientY - 192 + "px";
        gradient.style.opacity = "1";
      }
    }

    function onMouseLeave() {
      if (gradient) gradient.style.opacity = "0";
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    const onWordEnter = (e) => {
      e.currentTarget.style.textShadow = "0 0 20px rgba(200, 180, 160, 0.5)";
    };
    const onWordLeave = (e) => {
      e.currentTarget.style.textShadow = "none";
    };

    words.forEach((word) => {
      word.addEventListener("mouseenter", onWordEnter);
      word.addEventListener("mouseleave", onWordLeave);
    });

    function onClick(e) {
      const ripple = document.createElement("div");
      ripple.style.position = "fixed";
      ripple.style.left = e.clientX + "px";
      ripple.style.top = e.clientY + "px";
      ripple.style.width = "4px";
      ripple.style.height = "4px";
      ripple.style.background = "rgba(200, 180, 160, 0.6)";
      ripple.style.borderRadius = "50%";
      ripple.style.transform = "translate(-50%, -50%)";
      ripple.style.pointerEvents = "none";
      ripple.style.animation = "pulse-glow 1s ease-out forwards";
      document.body.appendChild(ripple);
      const id = setTimeout(() => ripple.remove(), 1000);
      timeouts.push(id);
    }

    document.addEventListener("click", onClick);

    let scrolled = false;

    function onScroll() {
      if (!scrolled) {
        scrolled = true;
        document.querySelectorAll(".floating-element").forEach((el, index) => {
          const id = setTimeout(() => {
            el.style.animationPlayState = "running";
          }, index * 200);
          timeouts.push(id);
        });
      }
    }

    window.addEventListener("scroll", onScroll);

    return () => {
      timeouts.forEach(clearTimeout);
      words.forEach((word) => {
        word.removeEventListener("mouseenter", onWordEnter);
        word.removeEventListener("mouseleave", onWordLeave);
      });
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="hero"
      className="font-primary relative min-h-screen w-full overflow-visible bg-gradient-to-br from-[#1a1d18] via-black to-black text-[#e6e1d7] pb-0"
    >
      {/* Grid Background */}
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(200,180,160,0.08)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Floating elements */}
      <div
        className="floating-element"
        style={{ top: "25%", left: "15%", animationDelay: "5s" }}
      />
      <div
        className="floating-element"
        style={{ top: "60%", left: "85%", animationDelay: "5.5s" }}
      />
      <div
        className="floating-element"
        style={{ top: "40%", left: "10%", animationDelay: "6s" }}
      />
      <div
        className="floating-element"
        style={{ top: "75%", left: "90%", animationDelay: "6.5s" }}
      />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-between px-8 pt-0 md:px-16">
        <div className="text-center">
          <div
            className="mt-4 h-px w-16 opacity-30"
            style={{
              background: `linear-gradient(to right, transparent, ${colors[200]}, transparent)`,
            }}
          />
        </div>

        <div className="mx-auto max-w-5xl text-center">
          <h1
            className="text-decoration text-3xl leading-tight font-extralight tracking-tight md:text-5xl lg:text-6xl"
            style={{ color: colors[50] }}
          >
            <div className="mb-4 md:mb-6 text-[#e6e1d7]">
              {["Delivering Innovation,", "Earning Confidence."].map((word, i) => (
                <span key={i} className="word" data-delay={1600 + i * 150}>
                  {word}{" "}
                </span>
              ))}
            </div>
            <div
              className="text-2xl leading-relaxed font-thin md:text-3xl lg:text-4xl"
              style={{ color: colors[200] }}
            >
              {[
                "Your Vision, Our Code",
                "—",
                "Exceptional Software Delivered.",
              ].map((word, i) => (
                <span key={i} className="word" data-delay={2600 + i * 150}>
                  {word}{" "}
                </span>
              ))}
            </div>
          </h1>

          {/* ✅ Avatar trust section using tooltip (Responsive) */}
<div className="flex flex-col items-center justify-center mt-8 space-y-2">
  <div className="w-full flex justify-center">
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8">
      <AnimatedTooltip items={people} />
    </div>
  </div>


            {/* ⭐ Stars + Text */}
            <div className="flex flex-col items-center">
              <div className="flex space-x-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-yellow-400"
                  >
                    <path d="M12 .587l3.668 7.568L24 9.75l-6 5.848L19.336 24 12 19.897 4.664 24 6 15.598 0 9.75l8.332-1.595z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-300 mt-1">
                Trusted by <span className="font-semibold text-white">100+</span> Innovators
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-0">
          <div
            className="mb-4 h-px w-16 opacity-30"
            style={{
              background: `linear-gradient(to right, transparent, ${colors[200]}, transparent)`,
            }}
          />
        </div>
      </div>

      {/* Mouse gradient */}
      <div
        ref={gradientRef}
        className="pointer-events-none fixed h-96 w-96 rounded-full opacity-0 blur-3xl transition-all duration-500 ease-out"
        style={{
          background: `radial-gradient(circle, ${colors[500]}0D 0%, transparent 100%)`,
        }}
      />
    </section>
  );
}
