import React from 'react';
import { motion } from 'motion/react';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    role: 'UX/UI & Product Designer Semi Senior',
    company: 'TSOFT',
    date: 'Febrero 2025 - Febrero 2026',
    description: 'Liderando el diseño de la plataforma principal, mejorando la retención de usuarios en un 25% mediante rediseños basados en datos y entrevistas.',
    clients: 'Clientes B2B empresariales',
    tech: ['Figma', 'Miro', 'React', 'Tailwind CSS']
  },
  {
    role: 'UX/I Designer',
    company: 'Proefex',
    date: 'Junio 2024 - Enero 2025',
    description: 'Diseño de interfaces para aplicaciones móviles y sitios web e-commerce. Creación de sistemas de diseño y prototipos interactivos de alta fidelidad.',
    clients: 'Retail, Fintech, Salud',
    tech: ['Adobe XD', 'Sketch', 'Framer']
  },
  {
    role: 'UX/UI Designer | Web Developer',
    company: 'Macanudo Marketing',
    date: 'Enero 2024 - Mayo 2024',
    description: 'Apoyo en investigación de usuarios, arquitectura de información y creación de wireframes para plataformas internas de gestión.',
    clients: 'Internos',
    tech: ['InVision', 'Axure', 'Miro']
  }
];

export function Experience() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Experiencia Profesional</h2>
          <p className="text-xl text-zinc-400">Mi trayectoria en el diseño de productos digitales</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l border-zinc-800 ml-4 md:ml-0 md:pl-8 space-y-12"
        >
          {experiences.map((exp, index) => (
            <motion.div key={index} variants={itemVariants} className="relative group">
              <span className="absolute -left-10 md:-left-[41px] flex items-center justify-center w-8 h-8 bg-zinc-900 border border-zinc-700 rounded-full ring-4 ring-[#2b2b2b] group-hover:bg-[#d240cb] group-hover:border-[#d240cb] transition-colors duration-300">
                <Briefcase size={14} className="text-zinc-400 group-hover:text-white" />
              </span>

              <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/80 p-6 md:p-8 rounded-2xl hover:bg-zinc-800/80 transition-colors duration-300 shadow-xl">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <p className="text-[#d240cb] font-medium text-lg">{exp.company}</p>
                  </div>
                  <span className="text-sm font-medium text-zinc-500 mt-2 md:mt-0 px-3 py-1 bg-zinc-800/50 rounded-full w-fit">
                    {exp.date}
                  </span>
                </div>

                <p className="text-zinc-400 leading-relaxed mb-6">{exp.description}</p>

                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-2 md:items-center text-sm text-zinc-500">
                    <span className="font-semibold text-zinc-300">Clientes:</span> {exp.clients}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="text-xs font-medium px-2.5 py-1 bg-zinc-800 text-zinc-300 rounded-md border border-zinc-700/50">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
