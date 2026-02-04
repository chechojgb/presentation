import React, { useState, useEffect } from 'react';

// --- GUION SUGERIDO PARA ELLA ---
// Slide 1: "Este descanso fue un respiro necesario. Viajé, desconecté y recargué energías haciendo lo que amo."
// Slide 2: "Ahora mismo mi vida es un ecosistema de actividades. Me muevo entre proyectos y tareas, y esa adrenalina me hace sentir viva."
// Slide 3: "Estar de vuelta aquí es mi fuente de entretenimiento. La universidad no es solo estudio, es mi lugar feliz."

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // SLIDE 1: VACACIONES & DESCANSO
    {
      id: 1,
      bg: "bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600",
      content: (
        <div className="flex flex-col items-center justify-center h-full text-white p-10">
          <div className="grid grid-cols-2 gap-6 w-full max-w-4xl">
            <div className="overflow-hidden rounded-3xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500 group">
              <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800" alt="Travel" className="w-full h-64 object-cover group-hover:scale-110 transition-transform" />
            </div>
            <div className="overflow-hidden rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 group">
              <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800" alt="Chill" className="w-full h-64 object-cover group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="mt-12 flex gap-10 text-8xl">
            <span className="animate-bounce">✈️</span>
            <span className="animate-pulse">🌊</span>
            <span className="animate-bounce delay-100">💤</span>
          </div>
        </div>
      )
    },
    // SLIDE 2: MOMENTO ACTUAL (MULTITASKING)
    {
      id: 2,
      bg: "bg-slate-900",
      content: (
        <div className="flex items-center justify-center h-full overflow-hidden">
          <div className="relative">
            {/* Elementos orbitando */}
            <div className="absolute -top-40 -left-40 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -right-40 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
            
            <div className="relative z-10 flex flex-col items-center">
               <div className="relative scale-125">
                  <div className="text-9xl filter drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">⚡</div>
                  <div className="absolute top-0 left-0 w-full h-full animate-ping opacity-20 bg-white rounded-full"></div>
               </div>
               
               <div className="grid grid-cols-3 gap-8 mt-20">
                  <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20 animate-fade-in">
                    <span className="text-5xl">💻</span>
                  </div>
                  <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20 animate-fade-in delay-150">
                    <span className="text-5xl">📚</span>
                  </div>
                  <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20 animate-fade-in delay-300">
                    <span className="text-5xl">☕</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )
    },
    // SLIDE 3: REGRESO A LA U (FELICIDAD)
    {
      id: 3,
      bg: "bg-white",
      content: (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="relative">
            <span className="text-[250px] leading-none">🏫</span>
            <div className="absolute top-0 -right-10 animate-bounce">
              <span className="text-8xl">❤️</span>
            </div>
          </div>
          <div className="flex space-x-4 mt-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`h-3 w-3 rounded-full bg-orange-500 animate-ping delay-${i * 100}`}></div>
            ))}
          </div>
          <div className="mt-10 grid grid-cols-4 gap-4">
             <img src="https://images.unsplash.com/photo-1523050335392-9bef867a0011?auto=format&fit=crop&w=400" className="w-32 h-32 object-cover rounded-full border-4 border-orange-200" alt="uni" />
             <img src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&w=400" className="w-32 h-32 object-cover rounded-full border-4 border-orange-200 translate-y-4" alt="uni" />
             <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=400" className="w-32 h-32 object-cover rounded-full border-4 border-orange-200" alt="uni" />
             <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400" className="w-32 h-32 object-cover rounded-full border-4 border-orange-200 translate-y-4" alt="uni" />
          </div>
        </div>
      )
    }
  ];

  const next = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  const prev = () => setCurrentSlide((prev) => (prev === 0 ? 0 : prev - 1));

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className={`h-screen w-screen transition-all duration-1000 ease-in-out ${slides[currentSlide].bg} overflow-hidden font-sans select-none`}>
      {/* Barra de Progreso Minimalista */}
      <div className="absolute top-0 left-0 w-full h-1.5 flex z-50">
        {slides.map((_, i) => (
          <div 
            key={i} 
            className={`h-full transition-all duration-700 ${i <= currentSlide ? 'bg-white/60' : 'bg-black/10'}`}
            style={{ width: `${100 / slides.length}%` }}
          />
        ))}
      </div>

      {/* Contenido */}
      <div className="h-full w-full" onClick={next}>
        {slides[currentSlide].content}
      </div>

      {/* Controles Táctiles/Mouse */}
      <div className="absolute bottom-8 w-full flex justify-between px-10 pointer-events-none">
        <button 
          onClick={(e) => { e.stopPropagation(); prev(); }}
          className={`pointer-events-auto p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all ${currentSlide === 0 ? 'opacity-0' : 'opacity-100'}`}
        >
          <span className="text-2xl text-white">←</span>
        </button>
        <div className="text-white/40 text-sm font-mono self-center">
          0{currentSlide + 1} / 0{slides.length}
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); next(); }}
          className={`pointer-events-auto p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all ${currentSlide === slides.length - 1 ? 'opacity-0' : 'opacity-100'}`}
        >
          <span className="text-2xl text-white">→</span>
        </button>
      </div>
    </div>
  );
};

export default Presentation;