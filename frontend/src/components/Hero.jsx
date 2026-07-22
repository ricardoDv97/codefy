import React from 'react';
import mazeImage from '../assets/hero-maze.png'; 

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] w-full flex items-center bg-[#0B0F1A] overflow-hidden">
      
      {/* Glows de fondo */}
      <div className="absolute top-[-5%] left-[-5%] w-[600px] h-[600px] bg-blue-600/10 blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[600px] h-[600px] bg-cyan-500/10 blur-[130px] pointer-events-none"></div>

      <div className="w-full px-6 md:px-12 lg:px-20 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-center justify-between w-full">
          
          {/* LADO IZQUIERDO: TEXTO */}
          <div className="w-full lg:w-[45%] text-left animate-fadeIn py-10">
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/20 bg-blue-500/10">
              <span className="text-blue-400 text-[10px] font-bold tracking-[0.4em] uppercase">
                Agencia de Software
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Fabricamos <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
                Soluciones <br /> Digitales
              </span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed border-l-4 border-blue-600/50 pl-6">
              Trazamos el camino más eficiente para que tu negocio domine el mercado digital con tecnología de vanguardia.
            </p>
          </div>

          {/* LADO DERECHO: IMAGEN */}
          <div className="w-full lg:w-[55%] flex justify-end relative">
            <div className="relative w-full max-w-[1000px] flex justify-end">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/20 blur-[120px] rounded-full"></div>
              
              <img 
                src={mazeImage} 
                alt="Code Factory Maze" 
                className="relative z-10 w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)] animate-float"
              />
            </div>
          </div>

        </div> {/* CIERRE DEL FLEX */}
      </div> {/* CIERRE DEL CONTENEDOR PRINCIPAL */}
    </section>
  );
};

export default Hero;