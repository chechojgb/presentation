import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Globe, Zap, Heart, Star, Cloud } from 'lucide-react';

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = [
    {
      title: "RECHARGE",
      subtitle: "THE ART OF DISCONNECTION",
      context: "I embraced the freedom of the road. Traveling allowed me to reset my mind and find the peace needed to come back stronger.",
      color: "#075985", 
      accent: "#38bdf8",
      emoji: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Airplane%20Arrival.png",
      memoji: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Family.png", // Ejemplo de estilo Apple
      images: [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800",
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800"
        
      ]
    },
    {
      title: "AMPLIFIED",
      subtitle: "POWERED BY MOMENTUM",
      context: "My life is a beautiful chaos. Juggling projects and responsibilities simultaneously has made me feel more productive and alive.",
      color: "#4c1d95", 
      accent: "#a78bfa",
      emoji: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Milky%20Way.png",
      memoji: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Woman%20Technologist.png",
      images: [
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800",
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800"
      ]
    },
    {
      title: "THRIVING",
      subtitle: "BACK IN MY ELEMENT",
      context: "University is my source of entertainment and connection. Being back in this environment is exactly where I belong.",
      color: "#7c2d12", 
      accent: "#fb923c",
      emoji: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People%20with%20activities/Woman%20and%20Man%20Holding%20Hands%20Medium%20Skin%20Tone.png",
      memoji: "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People%20with%20professions/Woman%20Student%20Medium%20Skin%20Tone.png",
      images: [
        "https://images.unsplash.com/photo-1523050335392-9bef867a0011?auto=format&fit=crop&w=800",
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800"
      ]
    }
  ];

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 1100);
    setTimeout(() => setIsAnimating(false), 2200);
  };

  return (
    <div 
      className="h-screen w-screen bg-black overflow-hidden font-sans select-none cursor-pointer text-white relative" 
      onClick={nextSlide}
    >
      
      {/* --- TRANSICIÓN: AVIÓN GIGANTE --- */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div 
            initial={{ x: "-150%" }}
            animate={{ x: "150%" }}
            transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[200] flex items-center pointer-events-none"
          >
            <div 
              className="absolute h-full w-full opacity-90"
              style={{ background: `linear-gradient(90deg, transparent, ${slides[currentSlide].accent}, #fff, ${slides[currentSlide].accent}, transparent)` }}
            />
            <div className="relative scale-150">
              <svg width="1000" height="300" viewBox="0 0 500 150">
                <path fill="white" d="M480,75c0,0-120,5-180,5S120,70,50,50c0,0-30-10-40,10c0,0-5,15,30,20s150,20,220,20s180-5,180-5L480,75z" />
                <path fill="#e2e8f0" d="M250,80l-80,60h-40l40-60H250z" />
                <path fill="#cbd5e1" d="M260,75l-90-65h-40l50,65H260z" />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <motion.div
        key={currentSlide}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.8 }}
        className="h-full w-full flex flex-col justify-center relative"
        style={{ backgroundColor: slides[currentSlide].color }}
      >
        {/* ELEMENTOS DECORATIVOS (Zonas vacías) */}
        <motion.img 
          src={slides[currentSlide].memoji}
          className="absolute top-10 left-10 w-40 h-40 z-20"
          animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <motion.img 
            src={slides[currentSlide].emoji}
            /* Cambié text-[100px] por w-20 (80px) o w-16 (64px) según qué tan chico lo quieras */
            className="absolute bottom-6 right-12 w-40 h-40 object-contain z-20"
            animate={{ y: [0, 8, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        

        

        <div className="relative z-10 grid grid-cols-12 h-full items-center px-16 md:px-24 gap-12">
          
          {/* FOTO 1 */}
          <motion.div 
            animate={{ y: [0, -30, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="col-span-3 h-[45vh] rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl self-start mt-20"
          >
            <img src={slides[currentSlide].images[0]} className="w-full h-full object-cover" />
          </motion.div>

          {/* TEXTO CENTRAL CON CHISPAS FRONTALES */}
          <div className="col-span-6 text-center relative py-10">
            
            {/* CHISPAS ADELANTE (Z-50) */}
            <div className="absolute inset-0 z-50 pointer-events-none">
                {[...Array(12)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ 
                          scale: [0, 1.5, 0], 
                          opacity: [0, 1, 0], 
                          y: [0, -150], 
                          x: [0, (i % 2 === 0 ? 150 : -150)] 
                        }}
                        transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.2 }}
                        className="absolute left-1/2 top-1/2"
                    >
                        <Sparkles size={35} className="text-yellow-300 fill-yellow-300 shadow-white" />
                    </motion.div>
                ))}
            </div>

            <h1 className="text-[7rem] md:text-[9rem] font-black italic tracking-tighter leading-none mb-4 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              {slides[currentSlide].title}
            </h1>
            
            <motion.h2 
              whileHover={{ scale: 1.1 }}
              className="text-2xl font-bold tracking-[0.4em] uppercase mb-8 bg-white text-black inline-block px-10 py-3 rounded-full shadow-xl"
            >
              {slides[currentSlide].subtitle}
            </motion.h2>

            <p className="text-2xl md:text-3xl font-medium italic text-white leading-relaxed drop-shadow-lg max-w-3xl mx-auto">
              "{slides[currentSlide].context}"
            </p>
          </div>

          {/* FOTO 2 */}
          <motion.div 
            animate={{ y: [0, 30, 0], rotate: [2, -2, 2] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="col-span-3 h-[45vh] rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl self-end mb-20"
          >
            <img src={slides[currentSlide].images[1]} className="w-full h-full object-cover" />
          </motion.div>

        </div>
      </motion.div>

      {/* PROGRESO APPLE STYLE */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-50 bg-black/20 backdrop-blur-md p-4 rounded-full border border-white/20">
        {slides.map((_, i) => (
          <div 
            key={i} 
            className={`transition-all duration-500 rounded-full ${i === currentSlide ? 'w-12 h-3 bg-white' : 'w-3 h-3 bg-white/40'}`} 
          />
        ))}
      </div>

    </div>
  );
};

export default App;