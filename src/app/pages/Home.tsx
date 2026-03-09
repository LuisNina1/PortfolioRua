import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { Competencies } from '../components/Competencies';
import { Technologies } from '../components/Technologies';
import { Education } from '../components/Education';
import { Contact } from '../components/Contact';

export default function Home() {
  return (
    <div className="bg-[#2b2b2b] text-white min-h-screen selection:bg-[#d240cb] selection:text-white font-sans overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Experience />
        <Competencies />
        <Technologies />
        <Education />
        <Contact />
      </main>
      
      <footer className="bg-zinc-950 py-8 border-t border-zinc-900 text-center">
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Anthonella Rua. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
}
