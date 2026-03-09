import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { projectsData } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === id);

  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 500], ['0%', '20%']);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#2b2b2b] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Proyecto no encontrado</h1>
          <Link to="/" className="text-[#d240cb] hover:underline flex items-center justify-center gap-2">
            <ArrowLeft size={20} /> Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#2b2b2b] text-white selection:bg-[#d240cb] selection:text-white pb-32">
      {/* Top Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#2b2b2b]/80 backdrop-blur-md border-b border-zinc-800">
        <div className="container mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <Link to="/" className="text-zinc-400 hover:text-white flex items-center gap-2 transition-colors">
            <ArrowLeft size={20} />
            <span className="font-medium">Volver</span>
          </Link>
          <div className="flex flex-col sm:flex-row items-center text-sm font-medium">
            <span className="text-zinc-500 hidden sm:block">Proyectos</span>
            <ChevronRight size={14} className="mx-2 text-zinc-600 hidden sm:block" />
            <span className="text-zinc-300 truncate max-w-[200px] sm:max-w-xs">{project.title}</span>
          </div>
        </div>
      </nav>

      {/* Hero Image Parallax */}
      <div className="relative h-[60vh] md:h-[80vh] overflow-hidden mt-16">
        <motion.div 
          style={{ y: backgroundY, opacity }} 
          className="absolute inset-0"
        >
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2b2b2b] via-[#2b2b2b]/60 to-transparent" />
        </motion.div>
        
        <div className="absolute bottom-0 left-0 w-full">
          <div className="container mx-auto px-6 md:px-12 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl"
            >
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="text-sm font-semibold px-4 py-1.5 bg-zinc-800/80 backdrop-blur-md text-zinc-300 rounded-full border border-zinc-700">
                    {t}
                  </span>
                ))}
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                {project.title}
              </h1>
              <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl">
                {project.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Case Study Content */}
      <main className="container mx-auto px-6 md:px-12 max-w-4xl mt-24 space-y-32">
        {/* Introducción */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#d240cb] mb-6">Introducción</h2>
            <div className="prose prose-lg prose-invert max-w-none text-zinc-300">
              <p className="text-xl leading-relaxed">
                {project.fullDescription}
              </p>
              <p className="leading-relaxed mt-6">
                Este proyecto representa un esfuerzo multidisciplinario enfocado en resolver las necesidades críticas de los usuarios manteniendo una estética limpia y una arquitectura robusta.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Full width image placeholder 1 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="-mx-6 md:-mx-12 lg:-mx-32 relative h-[50vh] md:h-[70vh] rounded-3xl overflow-hidden"
        >
          <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop" alt="Discovery Process" className="w-full h-full object-cover" />
        </motion.div>

        {/* Problema */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#d240cb] mb-6">El Problema</h2>
            <div className="prose prose-lg prose-invert max-w-none text-zinc-300">
              <p className="leading-relaxed mb-6">
                Los usuarios se enfrentaban a una curva de aprendizaje pronunciada debido a una interfaz sobrecargada y flujos de trabajo fragmentados. Las métricas indicaban un alto índice de abandono en las tareas clave.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Baja retención en los primeros 7 días de uso.</li>
                <li>Múltiples pasos innecesarios para completar acciones simples.</li>
                <li>Falta de jerarquía visual clara.</li>
              </ul>
            </div>
          </motion.div>
        </section>

        {/* Proceso de Diseño */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#d240cb] mb-6">Proceso de Diseño</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="prose prose-lg prose-invert max-w-none text-zinc-300">
                <h3 className="text-2xl font-semibold text-white mb-4">Research & Discovery</h3>
                <p className="leading-relaxed">
                  Comenzamos con entrevistas a profundidad a 15 usuarios core, seguidas de sesiones de card sorting para reestructurar la arquitectura de información.
                </p>
              </div>
              <div className="prose prose-lg prose-invert max-w-none text-zinc-300">
                <h3 className="text-2xl font-semibold text-white mb-4">Wireframing & Prototyping</h3>
                <p className="leading-relaxed">
                  Iteramos rápidamente desde bocetos en papel hasta prototipos interactivos en Figma de alta fidelidad, validándolos constantemente con el equipo técnico.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Full width image placeholder 2 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="-mx-6 md:-mx-12 lg:-mx-32 relative h-[60vh] md:h-[80vh] rounded-3xl overflow-hidden"
        >
          <img src="https://images.unsplash.com/photo-1555421689-d68471e189f2?q=80&w=1200&auto=format&fit=crop" alt="Wireframes" className="w-full h-full object-cover" />
        </motion.div>

        {/* Solución & Resultados */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#d240cb] mb-6">Solución</h2>
            <div className="prose prose-lg prose-invert max-w-none text-zinc-300">
              <p className="leading-relaxed">
                Diseñamos un sistema de componentes modular que redujo el ruido visual. Implementamos flujos guiados y progresivos que adaptan la interfaz según la madurez del usuario en la plataforma.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-green-400 mb-6">Resultados</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-center">
                <span className="block text-4xl font-bold text-white mb-2">+40%</span>
                <span className="text-sm text-zinc-400 uppercase tracking-wide">Engagement</span>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl text-center">
                <span className="block text-4xl font-bold text-white mb-2">-25%</span>
                <span className="text-sm text-zinc-400 uppercase tracking-wide">Drop-off Rate</span>
              </div>
            </div>
          </motion.div>
        </section>

      </main>

      {/* Next Project Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-32 border-t border-zinc-800 py-24 text-center"
      >
        <p className="text-xl text-zinc-500 mb-4 uppercase tracking-widest font-medium">Siguiente Proyecto</p>
        <Link 
          to="/" 
          className="text-4xl md:text-6xl font-bold text-white hover:text-[#d240cb] transition-colors inline-block group"
        >
          Volver al Inicio
          <span className="block h-1 w-0 bg-[#d240cb] mt-2 transition-all duration-300 group-hover:w-full mx-auto" />
        </Link>
      </motion.div>

    </div>
  );
}
