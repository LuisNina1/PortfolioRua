import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const uxCompetencies = [
  'UX Research', 'Discovery', 'User Flows', 'Arquitectura de información',
  'Customer Journeys', 'Service Blueprints', 'Storyboards', 'Análisis de datos',
  'Métricas UX', 'Accesibilidad'
];

const uiCompetencies = [
  'Prototipado interactivo', 'UI Kits', 'Diseño responsive', 'Pruebas de usabilidad',
  'A/B Testing', 'Motion Design', 'Design Systems', 'Product Thinking',
  'Diseño conversacional', 'Colaboración con front-end'
];

export function Competencies() {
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
    <section id="competencies" className="py-32 bg-zinc-900/40 border-y border-zinc-800/50">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Competencias</h2>
          <p className="text-xl text-zinc-400">Habilidades clave en el proceso de diseño de producto</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* UX Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-8 border-b border-zinc-800 pb-4 inline-block text-[#d240cb]">Diseño UX</h3>
            <ul className="space-y-4">
              {uxCompetencies.map((comp, idx) => (
                <motion.li key={idx} variants={itemVariants} className="flex items-center text-zinc-300">
                  <CheckCircle2 size={18} className="text-green-500 mr-3 shrink-0" />
                  <span>{comp}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* UI Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-8 border-b border-zinc-800 pb-4 inline-block text-[#d240cb]">Diseño UI</h3>
            <ul className="space-y-4">
              {uiCompetencies.map((comp, idx) => (
                <motion.li key={idx} variants={itemVariants} className="flex items-center text-zinc-300">
                  <CheckCircle2 size={18} className="text-green-500 mr-3 shrink-0" />
                  <span>{comp}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
