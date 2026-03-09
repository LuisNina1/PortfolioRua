import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const MAIN_LINKS = [
  { label: 'Perfil', href: '#profile' },
  { label: 'Experiencia', href: '#experience' },
  { label: 'Proyectos', href: '#projects' },
];

const OTHER_LINKS = [
  { label: 'Estadísticas', href: '#stats' },
  { label: 'Competencias', href: '#competencies' },
  { label: 'Tecnologías', href: '#technologies' },
  { label: 'Educación', href: '#education' },
  { label: 'Certificaciones', href: '#certifications' },
  { label: 'Contacto', href: '#contact' },
];

// --- Variantes de Animación de Framer Motion ---
const menuPanelVariants = {
  hidden: { x: '100%', transition: { type: 'tween', duration: 0.3, ease: 'easeInOut' } },
  visible: {
    x: 0,
    transition: {
      type: 'tween',
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1],
      staggerChildren: 0.05, // Retraso entre cada enlace
      delayChildren: 0.1     // Espera un poco antes de mostrar el primer enlace
    }
  }
};

const linkVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
      }
    } else {
      window.location.href = href;
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-[#1a1a1a]/80 backdrop-blur-lg shadow-xl py-4 border-b border-white/5' : 'bg-transparent py-6'
          }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#profile"
            onClick={(e) => handleSmoothScroll(e, '#profile')}
            className="text-2xl font-black tracking-tighter text-white z-50 relative group"
          >
            Anthonella
            <span className="text-[#d240cb] transition-colors duration-300 group-hover:text-white">.</span>
          </a>

          <div className="flex items-center space-x-8">
            {/* Desktop Main Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {MAIN_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className="text-sm font-semibold tracking-wide text-zinc-400 hover:text-white transition-colors relative group py-2"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#d240cb] transition-all duration-300 ease-out group-hover:w-full rounded-full"></span>
                </a>
              ))}
            </div>

            {/* Hamburger Button */}
            <button
              className="relative z-50 p-2 -mr-2 text-zinc-300 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu size={24} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Overlay Oscuro y Menú Lateral */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 cursor-pointer"
            />

            {/* Panel del Menú */}
            <motion.div
              variants={menuPanelVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="fixed top-0 right-0 h-screen w-full max-w-[340px] bg-[#1a1a1a] shadow-2xl z-50 flex flex-col border-l border-white/10"
            >
              {/* Header del Menú */}
              <div className="flex justify-end items-center p-6 md:p-8 h-[88px]">
                <button
                  className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 group"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Cerrar menú"
                >
                  <X size={26} strokeWidth={2.5} className="group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>

              {/* Lista de Enlaces */}
              <div className="flex flex-col px-8 md:px-12 py-4 space-y-2 overflow-y-auto custom-scrollbar">

                {/* Links Principales (Solo en Móvil) */}
                <div className="lg:hidden flex flex-col space-y-2 mb-6">
                  <motion.p variants={linkVariants} className="text-xs font-bold text-zinc-600 uppercase tracking-widest mb-2">
                    Principal
                  </motion.p>
                  {MAIN_LINKS.map((link) => (
                    <motion.a
                      variants={linkVariants}
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="text-2xl font-medium text-zinc-300 hover:text-white hover:translate-x-3 transition-all duration-300 group flex items-center"
                    >
                      <span className="w-0 h-[2px] bg-[#d240cb] mr-0 group-hover:w-4 group-hover:mr-3 transition-all duration-300"></span>
                      {link.label}
                    </motion.a>
                  ))}
                  <motion.div variants={linkVariants} className="w-full h-px bg-white/10 my-6"></motion.div>
                </div>

                {/* Links Secundarios (Desktop y Móvil) */}
                <div className="flex flex-col space-y-2">
                  <motion.p variants={linkVariants} className="text-xs font-bold text-zinc-600 uppercase tracking-widest mb-2">
                    Explorar
                  </motion.p>
                  {OTHER_LINKS.map((link) => (
                    <motion.a
                      variants={linkVariants}
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="text-xl md:text-2xl font-light text-zinc-400 hover:text-white hover:translate-x-3 transition-all duration-300 group flex items-center py-1"
                    >
                      <span className="w-0 h-[2px] bg-[#d240cb] mr-0 group-hover:w-4 group-hover:mr-3 transition-all duration-300 rounded-full"></span>
                      {link.label}
                    </motion.a>
                  ))}
                </div>

              </div>

              {/* Decoración inferior (opcional) */}
              <motion.div
                variants={linkVariants}
                className="mt-auto p-8 md:p-12"
              >
                <div className="w-12 h-1 bg-[#d240cb] rounded-full opacity-50"></div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}