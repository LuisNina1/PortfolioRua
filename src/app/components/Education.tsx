import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award } from 'lucide-react';

const education = [
  {
    institution: 'Tecsup',
    degree: 'Diseño y Desarrollo de Software',
    date: '2021 – 2023'
  },
  {
    institution: 'Coderhouse',
    degree: 'Diseño UX/UI',
    date: '2023'
  },
  {
    institution: 'Google Coursera',
    degree: 'Diseño de Experiencia de Usuario (UX)',
    date: '2024 – 2025'
  }
];

const certifications = [
  'Scrum Fundamentals Certified',
  'Diseño de sistemas a gran escala',
  'Motion Design con Figma',
  'Introducción al comportamiento del consumidor',
  'Gestión de proyectos ágiles',
  'Liderazgo en entornos digitales',
  'IA aplicada al desarrollo de software',
  'Cambridge KET',
  'Cambridge PET',
  'Cisco Get Connected',
  'Introducción a IoT',
  'Introducción a Ciberseguridad'
];

export function Education() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <>
      <section id="education" className="py-32 bg-zinc-900/30 border-y border-zinc-800/50">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Educación</h2>
            <p className="text-xl text-zinc-400">Formación académica y estudios</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {education.map((edu, idx) => (
              <motion.div key={idx} variants={itemVariants} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-[#d240cb]/50 transition-colors duration-300">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-[#d240cb] mb-6">
                  <GraduationCap size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{edu.institution}</h3>
                <p className="text-lg text-zinc-300 font-medium mb-4">{edu.degree}</p>
                <div className="inline-block px-3 py-1 bg-zinc-800 rounded-lg text-sm font-medium text-zinc-400 border border-zinc-700">
                  {edu.date}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="certifications" className="py-32 overflow-hidden relative">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Certificaciones</h2>
              <p className="text-xl text-zinc-400">Aprendizaje continuo</p>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Marquee Container (Sin pausa al hacer hover) */}
          <div className="relative overflow-hidden w-full">
            <div className="flex w-max animate-marquee gap-6 px-6 md:px-12 pb-12 pt-4">
              {[...certifications, ...certifications].map((cert, idx) => (
                <div
                  key={idx}
                  className="shrink-0 w-[280px] md:w-[320px] bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300"
                >
                  <Award size={32} className="text-[#d240cb] mb-6" />
                  <h3 className="text-lg font-bold text-white leading-snug">{cert}</h3>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}