import React from 'react';
import { motion } from 'motion/react';
import { Download, ArrowRight, Mail, Linkedin, Globe2 } from 'lucide-react';

export function Contact() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <>
      {/* Languages Section */}
      <section id="languages" className="py-24 bg-zinc-900/30 border-y border-zinc-800/50">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <Globe2 size={40} className="mx-auto text-[#d240cb] mb-6" />
            <h2 className="text-3xl font-bold text-white mb-8">Idiomas</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-8 text-xl text-zinc-300">
              <div className="bg-zinc-800/50 px-6 py-4 rounded-2xl border border-zinc-700/50">
                <span className="font-bold text-white">Español:</span> Nativo
              </div>
              <div className="bg-zinc-800/50 px-6 py-4 rounded-2xl border border-zinc-700/50">
                <span className="font-bold text-white">Inglés:</span> Intermedio avanzado (B1+)
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-[#d240cb]/10 blur-[100px]" />
        </div>

        <div className="container mx-auto px-6 md:px-12 max-w-4xl text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl font-bold text-white mb-6">
              ¿Quieres contactarme?
            </motion.h2>

            <motion.p variants={itemVariants} className="text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto">
              Estoy disponible para nuevos proyectos y oportunidades laborales.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <a href="#projects" className="inline-flex items-center justify-center space-x-2 px-10 py-4 bg-[#d240cb] hover:bg-[#ab34a5] active:bg-[#73216f] text-white rounded-full font-semibold transition-all shadow-lg shadow-[#d240cb]/25 group text-lg w-full sm:w-auto">
                <span>Ver proyectos</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="inline-flex items-center justify-center space-x-2 px-10 py-4 bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 rounded-full font-semibold transition-all text-lg w-full sm:w-auto">
                <Download size={20} />
                <span>Descargar CV</span>
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex justify-center space-x-8 mt-16 pt-16 border-t border-zinc-800/50">
              <a href="#" className="text-zinc-500 hover:text-[#d240cb] transition-colors">
                <Linkedin size={28} />
                <span className="sr-only">LinkedIn</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
