import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // o 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { projectsData } from '../data/projects';

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1 === projectsData.length ? 0 : prev + 1));
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev === 0 ? projectsData.length - 1 : prev - 1));
  };

  return (
    <section id="projects" className="relative h-screen bg-zinc-900 flex flex-col justify-center overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-12 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Experiencia profecional</h2>
          <p className="text-lg text-zinc-400">
            Mi trayectoria en el diseño de productos digitales.
          </p>
        </div>
      </div>

      <div className="relative w-full flex items-center justify-center">
        {/* Botón Izquierda */}
        <button
          onClick={prevProject}
          className="absolute left-4 md:left-10 z-30 p-4 rounded-full bg-white/5 hover:bg-white/10 text-white backdrop-blur-md transition-all border border-white/10"
        >
          <ChevronLeft size={32} />
        </button>

        {/* Contenedor del Slider */}
        <div className="w-full max-w-5xl px-6 h-[500px] md:h-[600px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <Link
                to={`/project/${projectsData[currentIndex].id}`}
                className="group relative w-full h-full rounded-3xl overflow-hidden shadow-2xl block"
              >
                <img
                  src={projectsData[currentIndex].image}
                  alt={projectsData[currentIndex].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {projectsData[currentIndex].tech.map((t) => (
                      <span key={t} className="text-xs font-semibold px-3 py-1 bg-white/20 backdrop-blur-md text-white rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {projectsData[currentIndex].title}
                      </h3>
                      <p className="text-zinc-300 max-w-md line-clamp-2">
                        {projectsData[currentIndex].description}
                      </p>
                    </div>
                    <div className="w-16 h-16 bg-[#d240cb] rounded-full flex items-center justify-center text-white shadow-lg">
                      <ArrowUpRight size={32} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Botón Derecha */}
        <button
          onClick={nextProject}
          className="absolute right-4 md:right-10 z-30 p-4 rounded-full bg-white/5 hover:bg-white/10 text-white backdrop-blur-md transition-all border border-white/10"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Indicadores de puntos (opcional) */}
      <div className="flex justify-center gap-2 mt-8">
        {projectsData.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all ${i === currentIndex ? 'w-8 bg-[#d240cb]' : 'w-2 bg-zinc-600'}`}
          />
        ))}
      </div>
    </section>
  );
}