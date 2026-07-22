import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesGrid from './components/ServicesGrid';
import Portfolio from './components/Portfolio';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import AuthScreen from './components/AuthScreen';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [view, setView] = useState('landing'); 
  const [user, setUser] = useState(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // EFECTO DE PERSISTENCIA: Al iniciar el sitio, comprueba si hay un usuario logueado en localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        if (parsedUser.rol === 'admin') {
          setView('admin_panel');
        }
      } catch (e) {
        console.error("Error al restaurar sesión activa:", e);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    // Persistimos los datos ingresados
    localStorage.setItem('user', JSON.stringify(userData));
    
    if (userData.rol === 'admin') {
      setView('admin_panel');
    } else {
      setView('landing');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    localStorage.removeItem('user'); // Eliminamos los datos locales de sesión
    setUser(null);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white flex flex-col relative">
      {/* Navbar - Pasamos el usuario activo y las funciones */}
      <Navbar 
        setView={setView} 
        user={user} 
        onLogout={handleLogout} 
        openContact={() => setIsContactModalOpen(true)} 
      />
      
      <main className="flex-grow pt-20">
        {view === 'landing' && (
          <div className="animate-fadeIn">
            <Hero />
            <section id="servicios" className="scroll-mt-24">
              <ServicesGrid />
            </section>
            <section id="portafolio" className="scroll-mt-24">
              <Portfolio />
            </section>
            {/* Formulario de mail estándar al final de la landing */}
            <ContactForm />
          </div>
        )}

        {view === 'auth' && (
          <div className="flex justify-center items-center py-12 px-4 min-h-[70vh]">
            <div className="w-full max-w-md bg-[#161B22] p-8 rounded-2xl border border-gray-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>
              <button 
                onClick={() => setView('landing')}
                className="text-gray-500 hover:text-white mb-6 flex items-center gap-2 text-sm transition"
              >
                <span>←</span> Regresar al inicio
              </button>
              {/* Corregido: onAuthSuccess mapea correctamente con la función de inicio de sesión */}
              <AuthScreen onAuthSuccess={handleAuthSuccess} />
            </div>
          </div>
        )}

        {view === 'admin_panel' && user?.rol === 'admin' && (
          <div className="animate-slideUp min-h-screen">
             <AdminDashboard user={user} onLogout={handleLogout} />
          </div>
        )}
      </main>

      {/* MODAL DE CONTACTO GENERAL */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop (Fondo oscuro) */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsContactModalOpen(false)}
          ></div>
          
          {/* Contenido del Modal */}
          <div className="relative bg-[#161B22] border border-gray-800 p-8 rounded-3xl max-w-sm w-full shadow-2xl animate-fadeIn">
            <button 
              onClick={() => setIsContactModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white text-xl"
            >
              &times;
            </button>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-headset text-blue-500 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-2">Contacto Directo</h3>
              <p className="text-gray-400 text-sm mb-8">¿Tienes una duda urgente? ¡Hablemos por WhatsApp!</p>
              
              <div className="space-y-4">
                <a 
                  href="https://wa.me/543765050224" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-900/20"
                >
                  <i className="fab fa-whatsapp text-xl"></i>
                  WhatsApp Business
                </a>
                
                <a 
                  href="mailto:admin@codefactory.com"
                  className="flex items-center justify-center gap-3 w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl font-bold transition-all"
                >
                  <i className="far fa-envelope text-xl"></i>
                  Enviar Email
                </a>
              </div>

              <p className="mt-8 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                Codefy Solutions
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer /> 
    </div>
  );
}

export default App;