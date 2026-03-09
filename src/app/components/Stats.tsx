import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'motion/react';

const stats = [
  { label: 'Años de experiencia', value: 4, suffix: '+' },
  { label: 'Proyectos realizados', value: 35, suffix: '+' },
  { label: 'Equipos colaborados', value: 12, suffix: '' },
];

function Counter({ value, suffix }: { value: number, suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  useEffect(() => {
    if (inView && ref.current) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate(v) {
          if (ref.current) {
            ref.current.textContent = Math.round(v).toString() + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [inView, value, suffix]);

  return <span ref={ref} className="text-5xl md:text-6xl font-bold text-white tracking-tighter">0</span>;
}

export function Stats() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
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

  return (
    <section id="stats" className="py-24 bg-zinc-900/30 border-y border-zinc-800/50 relative overflow-hidden">
      {/* Subtle animated background shape */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[50%] right-[10%] w-[40rem] h-[40rem] rounded-full bg-[#d240cb]/5 blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-zinc-800"
        >
          {stats.map((stat, i) => (
            <motion.div key={i} variants={itemVariants} className="flex flex-col items-center justify-center pt-8 md:pt-0">
              <div className="text-[#d240cb] mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-zinc-400 font-medium text-lg uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
