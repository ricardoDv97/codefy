import React, { useState } from 'react';
import logo from '../assets/logoCodefy.webp'; 

const Navbar = ({ setView, user, onLogout, openContact }) => {
  // Lógica de scroll para secciones de la landing
  const scrollToSection = (id) => {
    setView('landing'); 
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleHomeClick = () => {
    setView('landing');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B0F1A]/80 backdrop-blur-md border-b border-gray-800/30">
        <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo con tamaño h-16 (grande pero equilibrado) */}
          <div 
            className="flex items-center cursor-pointer transition-transform hover:scale-105 active:scale-95" 
            onClick={handleHomeClick}
          >
            <img src={logo} alt="Code Factory Logo" className="h-16 w-auto object-contain" />
          </div>

          <div className="flex items-center gap-10">
            {/* Enlaces de navegación */}
            <ul className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide text-gray-400">
              <li onClick={handleHomeClick} className="hover:text-blue-500 transition-colors cursor-pointer">Inicio</li>
              <li onClick={() => scrollToSection('servicios')} className="hover:text-blue-500 transition-colors cursor-pointer">Servicios</li>
              <li onClick={() => scrollToSection('portafolio')} className="hover:text-blue-500 transition-colors cursor-pointer">Proyectos</li>
              {/* Usamos directamente la prop openContact de App.jsx para coordinar un solo modal de contacto */}
              <li 
                onClick={openContact} 
                className="hover:text-blue-500 transition-colors cursor-pointer text-blue-400"
              >
                Contacto
              </li>
            </ul>

            {/* SECCIÓN DE SESIÓN */}
            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4 border-l border-gray-800 pl-6">
                  <div className="flex flex-col items-end leading-tight">
                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Sesión activa</span>
                    <span className="text-blue-400 text-sm font-medium">{user.nombre}</span>
                  </div>
                  <button 
                    onClick={onLogout}
                    className="bg-red-500/10 text-red-500 border border-red-500/20 px-5 py-2 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 text-[10px] font-bold uppercase tracking-tighter"
                  >
                    Salir
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setView('auth')}
                  className="px-8 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-[0_10px_20px_rgba(37,99,235,0.2)] active:scale-95"
                >
                  Acceder
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
