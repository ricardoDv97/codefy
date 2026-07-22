import React, { useState, useEffect } from 'react';

const ServicesGrid = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchServices = () => {
    fetch('http://localhost/CodeFactorySolutions/Backend/index.php?route=services')
      .then(res => res.json())
      .then(data => {
        setServices(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error al cargar servicios:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchServices();
  }, []);

  if (loading) return <div className="text-center py-20 text-white">Cargando servicios...</div>;

  return (
    <section id="servicios" className="py-20 bg-[#0a0a0a] scroll-mt-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Nuestros <span className="text-blue-500">Servicios</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.length > 0 ? services.map((service) => (
            <div 
              key={service.id}
              className="relative group p-[1px] rounded-2xl transition-all duration-500 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 rounded-2xl blur transition-opacity duration-500"></div>
              
              <div className="relative h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 overflow-hidden flex flex-col">
                <img 
                  src={`http://localhost/CodeFactorySolutions/public/${service.imagen_url}`} 
                  alt={service.titulo} 
                  className="w-full h-40 object-cover rounded-lg mb-4 opacity-80 group-hover:opacity-100 transition-opacity"
                  onError={(e) => e.target.src = 'https://via.placeholder.com/400x200?text=No+Image'}
                />
                
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">{service.titulo}</h3>
                <p className="text-gray-400 text-sm mb-4 flex-grow">{service.descripcion}</p>
                
                <div className="flex justify-between items-center mt-auto border-t border-white/10 pt-4">
                  <span className="text-white font-bold text-lg">${service.precio_base}</span>
                  <span className="text-[10px] uppercase tracking-widest text-gray-500">{service.categoria}</span>
                </div>
              </div>
            </div>
          )) : (
            <p className="text-center text-gray-500 col-span-3">No hay servicios disponibles actualmente.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;