import React, { useEffect, useState } from 'react';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost/CodeFactorySolutions/Backend/index.php?route=projects')
      .then(res => res.json())
      .then(data => {
        setProjects(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error al cargar portafolio:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-20 text-white">Cargando portafolio...</div>;

  return (
    <section id="casos-exito" className="bg-[#111827] py-20 px-10 border-t border-gray-800 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-[#F3F4F6]">
          Casos de <span className="text-[#3B82F6]">Éxito</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.length > 0 ? projects.map((proj) => (
            <div key={proj.id} className="group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800">
              <div className="p-8">
                <span className="text-[#3B82F6] text-xs font-bold uppercase tracking-widest">Proyecto Destacado</span>
                <h3 className="text-2xl font-bold text-white mt-2">{proj.nombre || 'Sin título'}</h3>
                <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                  {proj.descripcion || 'Sin descripción disponible.'}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {proj.tecnologias ? proj.tecnologias.split(',').map(tech => (
                    <span key={tech} className="px-3 py-1 bg-gray-800 text-xs text-gray-300 rounded-full">
                      {tech.trim()}
                    </span>
                  )) : (
                    <span className="text-gray-500 text-xs">No especificadas</span>
                  )}
                </div>
                {proj.imagen_url && (
                  <img 
                    src={`http://localhost/CodeFactorySolutions/public/${proj.imagen_url}`} 
                    alt={proj.nombre} 
                    className="w-full h-48 object-cover rounded-xl mt-6 opacity-80 group-hover:opacity-100 transition-opacity"
                    onError={(e) => e.target.src = 'https://via.placeholder.com/400x200?text=No+Image'}
                  />
                )}
              </div>
            </div>
          )) : (
            <p className="text-center text-gray-500 col-span-2">No hay proyectos disponibles actualmente.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;