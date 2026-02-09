import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: '01',
    accent: 'RETURN',
    title: 'BACK TO THE UNIVERSITY', // Ahora se acomodará en dos o tres líneas
    phrase: 'The weight of a new beginning.',
    bg: '#341f01',
    img: '/images/uni.jpg'
  },
  {
    id: '02',
    accent: 'PAUSE',
    title: 'THE BREAK',
    phrase: 'Chapter I: Moments with him.',
    bg: '#000000',
    img: '/images/hyh.jpeg'
  },
  {
    id: '03',
    accent: 'LEVEL UP',
    title: 'NEW HOBBY',
    phrase: 'Chapter II: Digital architectures.',
    bg: '#1a3d2e',
    img: '/images/minecraft.png'
  },
  {
    id: '04',
    accent: 'CITY LIGHTS',
    title: 'THE TRAVEL',
    phrase: 'NUEVAYoL: A concert for the soul.',
    bg: '#540d0d',
    img: '/images/nb.jpeg'
  },
  {
    id: '05',
    accent: 'VIBES',
    title: 'FEELINGS',
    phrase: 'Nowadays',
    bg: '#000000',
    img: '' // Sin imagen
  }
];

export default function CinematicSlider() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const hasImage = slide.img !== '';

  return (
    <div 
      className="h-screen w-screen overflow-hidden flex items-center justify-center cursor-crosshair transition-colors duration-1000"
      style={{ backgroundColor: slide.bg }}
      onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
    >
      {/* GHOST TEXT */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.h2 
            key={index + "-ghost"}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.05 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
            className="text-[30vw] font-black text-white whitespace-nowrap select-none"
          >
            {slide.accent}
          </motion.h2>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={index}
          className={`relative z-10 w-full max-w-[90vw] grid grid-cols-12 items-center ${!hasImage ? 'flex justify-center' : ''}`}
        >
          {/* CONTENEDOR DE IMAGEN (Solo si existe) */}
          {hasImage && (
            <div className="col-span-12 lg:col-span-7 relative overflow-hidden">
              <motion.div
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                exit={{ clipPath: 'inset(0 0 0 100%)' }}
                transition={{ duration: 1.4, ease: [0.83, 0, 0.17, 1] }}
              >
                <motion.img
                  initial={{ scale: 1.3, filter: 'grayscale(60%)' }}
                  animate={{ scale: 1, filter: 'grayscale(0%)' }}
                  src={slide.img}
                  className="w-full h-[50vh] lg:h-[70vh] object-cover contrast-110 shadow-2xl"
                />
              </motion.div>
            </div>
          )}

          {/* TEXTO PRINCIPAL */}
          <div className={`${hasImage ? 'absolute right-0 lg:right-20 col-span-5' : 'col-span-12 flex flex-col items-center text-center'} z-20 pointer-events-none`}>
            <motion.div
              initial={{ x: hasImage ? 50 : 0, y: hasImage ? 0 : 50, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className={`flex flex-col ${hasImage ? 'items-end text-right' : 'items-center text-center'}`}
            >
              <span className="text-white font-mono tracking-[0.8em] mb-4 text-xs opacity-50">
                {slide.id} // {slide.accent}
              </span>
              
              <h1 className={`text-white font-black leading-[0.85] tracking-tighter m-0 
                ${hasImage ? 'text-6xl lg:text-[8rem] max-w-2xl' : 'text-8xl lg:text-[12rem]'} `}
              >
                {slide.title}
              </h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 1 }}
                className={`text-white mt-8 text-lg lg:text-xl font-light italic max-w-sm leading-relaxed 
                  ${hasImage ? 'border-r-2 border-white pr-6' : 'border-b border-white pb-4'}`}
              >
                {slide.phrase}
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* FOOTER INDICATORS */}
      <div className="absolute bottom-12 left-12 flex flex-col gap-2">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-[2px] transition-all duration-500 ${i === index ? 'w-12 bg-white' : 'w-4 bg-white/20'}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}