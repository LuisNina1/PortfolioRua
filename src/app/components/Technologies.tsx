import React from 'react';
import { motion } from 'motion/react';
import { Layers, Palette, Bot, Code, Database, LineChart, Notebook } from 'lucide-react';

const techCategories = [
  {
    icon: <Layers className="w-6 h-6" />,
    title: 'UX',
    items: ['Maze', 'Hotjar', 'FigJam', 'Optimal Workshop', 'UserTesting', 'UXCam', 'Qualtrics']
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: 'UI',
    items: ['Figma', 'Adobe XD', 'Sketch', 'Webflow', 'Framer', 'Photoshop', 'LottieFiles']
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: 'IA Aplicada',
    items: ['Stitch', 'MagicPath', 'Lovable', 'Figma Make', 'Claude Code']
  },
  {
    icon: <Code className="w-6 h-6" />,
    title: 'Desarrollo',
    items: ['HTML', 'CSS', 'Javascript', 'NextJS', 'React', 'Bootstrap', 'Tailwind', 'Material UI']
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: 'Datos',
    items: ['Python', 'Java', 'SQL', 'MongoDB']
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: 'Analítica',
    items: ['Google Tag Manager', 'Google Analytics', 'Google Search Console']
  },
  {
    icon: <Notebook className="w-6 h-6" />,
    title: 'Productividad',
    items: ['Notion', 'ClickUp', 'Jira', 'Miro', 'Trello', 'Github']
  }
];

export function Technologies() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } 
    }
  };

  return (
    <section id="technologies" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Tecnologías</h2>
          <p className="text-xl text-zinc-400">Herramientas que utilizo en mi proceso de trabajo diario</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {techCategories.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors duration-300">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-zinc-800 rounded-lg text-[#d240cb]">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((tech) => (
                  <span key={tech} className="text-sm px-3 py-1.5 bg-zinc-800 text-zinc-300 rounded-lg border border-zinc-700">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
