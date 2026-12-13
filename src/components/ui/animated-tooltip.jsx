"use client";

import React, { useState, useRef } from "react";
import { motion as Motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";

export const AnimatedTooltip = ({ items }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const x = useMotionValue(0);
  const animationFrameRef = useRef(null);
  const springConfig = { stiffness: 100, damping: 15 };

  const rotate = useSpring(useTransform(x, [-100, 100], [-10, 10]), springConfig);
  const translateX = useSpring(useTransform(x, [-100, 100], [-30, 30]), springConfig);

  const handleMouseMove = (e) => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = requestAnimationFrame(() => {
      const halfWidth = e.target.offsetWidth / 2;
      x.set(e.nativeEvent.offsetX - halfWidth);
    });
  };

  return (
    <div className="flex items-center">
      {items.map((item, index) => {
        const isHovered = hoveredIndex === item.id;

        return (
          <div
            key={item.id}
            className={`relative group ${index !== 0 ? "-ml-6 -mt-2" : ""}`}
            style={{ zIndex: isHovered ? 50 : index }} // pop the hovered one above
            onMouseEnter={() => setHoveredIndex(item.id)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <AnimatePresence>
              {isHovered && (
                <Motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: -10, scale: 1.05 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  style={{ translateX, rotate, whiteSpace: "nowrap" }}
                  className="absolute -top-24 left-1/2 z-50 flex flex-col items-center justify-center rounded-lg bg-[#1a1d18] bg-opacity-80 px-4 py-2 shadow-xl"
                >
                  <div className="absolute -bottom-1 h-1 w-1/4 bg-gradient-to-r from-transparent via-[#6b5545] to-transparent" />
                  <div className="absolute -bottom-1 left-1/4 h-1 w-1/2 bg-gradient-to-r from-transparent via-[#c8b4a0] to-transparent" />

                  <div className="relative z-30 text-sm font-semibold text-white drop-shadow-md">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#c8b4a0]">{item.designation}</div>
                </Motion.div>
              )}
            </AnimatePresence>

            <Motion.img
              src={item.image}
              alt={item.name}
              height={100}
              width={100}
              onMouseMove={handleMouseMove}
              animate={{
                scale: isHovered ? 1.15 : 1,
                y: isHovered ? -10 : 0,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="h-12 w-12 rounded-full border-2 border-[#c8b4a0] object-cover object-top cursor-pointer"
            />
          </div>
        );
      })}
    </div>
  );
};
