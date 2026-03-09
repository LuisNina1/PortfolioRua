import React, { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import Lenis from '@studio-freight/lenis';
import { BackgroundBlobs } from './components/ui/BackgroundBlobs';

function App() {
  useEffect(() => {
    // Inicializamos Lenis
    const lenis = new Lenis({
      duration: 2.9, // 👈 AQUÍ CONTROLAS LA VELOCIDAD. Un número mayor = más lento. Por defecto es 1.2
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva de animación
      smooth: true,
      smoothTouch: true, // Opcional: si quieres que también se aplique en pantallas táctiles
    });

    // Función para sincronizar Lenis con los frames del navegador
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Limpiamos la instancia cuando el componente se desmonte
    return () => {
      lenis.destroy();
    };
  }, []);

  return (<div className="relative min-h-screen bg-[#1c1c1e] text-white">

    {/* Capa de fondo animada */}
    <BackgroundBlobs />

    {/* Contenido principal con z-10 para que esté por encima del fondo */}
    <RouterProvider router={router} />

  </div>)
}

export default App;
