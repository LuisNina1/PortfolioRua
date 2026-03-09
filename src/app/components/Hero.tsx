import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Download, ArrowRight } from 'lucide-react';

const specialties = [
  'SaaS', 'B2B', 'B2C', 'Figma', 'Adobe XD', 'Sketch', 'Webflow', 'Framer',
  'Front-end Development', 'CSS', 'HTML', 'Javascript', 'Análisis Digital', 'Research', 'Visual', 'AI'
];

export function Hero() {
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], ['0%', '20%']);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = href;
    }
  };


  return (
    <section id="profile" className="relative min-h-[95vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Parallax Background Elements */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 pointer-events-none -z-10"
      >
        <div className="absolute top-1/4 -left-[10%] w-[40rem] h-[40rem] rounded-full bg-[#d240cb]/10 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 -right-[10%] w-[35rem] h-[35rem] rounded-full bg-emerald-500/10 blur-[100px] mix-blend-screen" />
      </motion.div>

      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center"
        >
          {/* Left Column */}
          <div className="flex flex-col space-y-6 max-w-2xl z-10">
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 rounded-full px-4 py-1.5 w-fit">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-zinc-300">Disponible para nuevos proyectos</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
              Anthonella Rua
            </motion.h1>

            <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-medium text-zinc-400">
              UX/UI & Product Designer Semi Senior
            </motion.h2>

            <motion.p variants={itemVariants} className="text-lg text-zinc-400 leading-relaxed">
              Diseño experiencias digitales intuitivas y escalables, con enfoque en productos SaaS y plataformas B2B/B2C, uniendo la investigación de usuarios con una estética visual de primer nivel.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-2 pt-2 pb-4">
              {specialties.map((spec) => (
                <span key={spec} className="text-xs font-medium px-3 py-1 bg-zinc-800 text-zinc-300 rounded-full border border-zinc-700/50">
                  {spec}
                </span>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                onClick={(e) => handleSmoothScroll(e, "#projects")}
                href="#projects" className="inline-flex items-center justify-center space-x-2 px-8 py-3.5 bg-[#d240cb] hover:bg-[#ab34a5] active:bg-[#73216f] text-white rounded-full font-semibold transition-all shadow-lg shadow-[#d240cb]/25 group">
                <span>Ver proyectos</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="inline-flex items-center justify-center space-x-2 px-8 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 rounded-full font-semibold transition-all">
                <Download size={18} />
                <span>Descargar CV</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column (Image) */}
          <motion.div
            variants={itemVariants}
            className="relative lg:h-[600px] flex items-center justify-center lg:justify-end mt-12 lg:mt-0"
          >
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl z-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/80 via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop"
                alt="Anthonella Rua - UX/UI Designer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative background shapes for photo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-[#d240cb]/20 to-transparent rounded-full blur-[80px] -z-10"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
