import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  { id: "01", accent: "RETURN", bg: "#341f01", img: "/images/uni.jpg" },
  { id: "02", accent: "PAUSE", bg: "#000000", img: "/images/hyh.jpeg" },
  { id: "03", accent: "LEVEL UP", bg: "#1a3d2e", img: "/images/losDosh.jpeg" },
  { id: "04", accent: "CITY LIGHTS", bg: "#540d0d", img: "/images/nb.jpeg" },
  { id: "05", accent: "VIBES", bg: "#000000", img: "" },
];

export default function MuseumElegantSlider() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const hasImage = slide.img !== "";

  return (
    <div
      className="relative h-screen w-screen overflow-hidden flex items-center justify-center transition-colors duration-[1400ms]"
      style={{ backgroundColor: slide.bg }}
      onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
    >
      {/* Soft Light Gradient */}
      <div className="absolute inset-0 pointer-events-none 
        bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)]" />

      {/* Animated Film Grain */}
      <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none animate-pulse"
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />

      {/* Ghost Accent */}
      <AnimatePresence mode="wait">
        <motion.h2
          key={index + "-ghost"}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.025, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
          className="absolute text-[24vw] font-black text-white select-none pointer-events-none tracking-tight"
        >
          {slide.accent}
        </motion.h2>
      </AnimatePresence>

      {/* Artwork */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="relative flex items-center justify-center w-full h-full"
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 1.6 }}
        >
          {hasImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="relative max-h-[82vh] max-w-[88vw] border border-white/10 p-8 bg-black/30 backdrop-blur-md shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
            >
              <motion.img
                src={slide.img}
                className="max-h-[72vh] object-contain"
                animate={{ scale: 1.04 }}
                transition={{ duration: 18, ease: "linear" }}
              />

              {/* Vignette */}
              <div className="absolute inset-0 pointer-events-none 
                bg-[radial-gradient(circle,transparent_60%,rgba(0,0,0,0.7)_100%)]" />
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Museum Label */}
      <motion.div
        key={index + "-label"}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-12 left-12 text-white text-xs tracking-[0.5em] font-light select-none"
      >
        {slide.id} — {slide.accent}
      </motion.div>

      {/* Indicators */}
      <div className="absolute bottom-12 right-12 flex gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-[2px] transition-all duration-500 ${
              i === index ? "w-14 bg-white/70" : "w-4 bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
