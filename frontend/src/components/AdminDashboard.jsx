import React, { useState, useEffect } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('services');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  // Estados para los formularios de creación
  const [serviceForm, setServiceForm] = useState({ nombre: '', descripcion: '', precio: '' });
  const [projectForm, setProjectForm] = useState({ titulo: '', descripcion: '', url_github: '', url_demo: '' });
  const [imageFile, setImageFile] = useState(null);

  const API_BASE = 'http://localhost/CodeFactorySolutions/Backend/index.php';

  // Cargar datos según la pestaña activa
  const fetchData = async () => {
    setLoading(true);
    let route = 'services';
    if (activeTab === 'projects') route = 'portfolio';
    if (activeTab === 'messages') route = 'contact';

    try {
      const res = await fetch(`${API_BASE}?route=${route}`);
      const result = await res.json();
      
      // Control robusto para asegurar un array limpio
      if (Array.isArray(result)) {
        setData(result);
      } else if (result && Array.isArray(result.data)) {
        setData(result.data);
      } else {
        console.warn("La API no devolvió un formato de array esperado:", result);
        setData([]);
      }
    } catch (error) {
      console.error("Error al cargar datos:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  // Manejar eliminación corregida por ruta específica
  const handleDelete = async (id) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este registro?")) return;

    let deleteRoute = '';
    if (activeTab === 'services') deleteRoute = 'services/delete';
    else if (activeTab === 'projects') deleteRoute = 'projects/delete';
    else if (activeTab === 'messages') deleteRoute = 'messages/delete';

    try {
      const res = await fetch(`${API_BASE}?route=${deleteRoute}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const result = await res.json();
      if (result.status === 'success') {
        alert("Eliminado correctamente");
        fetchData();
      } else {
        alert("Error al eliminar");
      }
    } catch (error) {
      console.error("Error en la petición de borrado:", error);
    }
  };

  // Crear Servicio
  const handleCreateService = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('nombre', serviceForm.nombre);
    formData.append('descripcion', serviceForm.descripcion);
    formData.append('precio', serviceForm.precio);
    if (imageFile) formData.append('imagen', imageFile);

    try {
      const res = await fetch(`${API_BASE}?route=services/create`, {
        method: 'POST',
        body: formData
      });
      const result = await res.json();
      if (result.status === 'success') {
        alert("Servicio creado con éxito");
        setServiceForm({ nombre: '', descripcion: '', precio: '' });
        setImageFile(null);
        fetchData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Crear Proyecto
  const handleCreateProject = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('titulo', projectForm.titulo);
    formData.append('descripcion', projectForm.descripcion);
    formData.append('url_github', projectForm.url_github);
    formData.append('url_demo', projectForm.url_demo);
    if (imageFile) formData.append('imagen', imageFile);

    try {
      const res = await fetch(`${API_BASE}?route=projects/create`, {
        method: 'POST',
        body: formData
      });
      const result = await res.json();
      if (result.status === 'success') {
        alert("Proyecto creado con éxito");
        setProjectForm({ titulo: '', descripcion: '', url_github: '', url_demo: '' });
        setImageFile(null);
        fetchData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Panel de Administración
            </h1>
            <p className="text-sm text-gray-400 mt-1">Bienvenido al centro de control de <span className="text-blue-400 font-bold">C&lt;&gt;defy</span></p>
          </div>
          <div className="bg-gray-800/50 px-4 py-2 rounded-xl border border-gray-700/50 text-xs font-semibold text-gray-300">
            Rol: Administrador
          </div>
        </header>

        {/* Pestañas de Navegación */}
        <div className="flex gap-2 mb-8 bg-gray-900/40 p-1.5 rounded-xl border border-gray-800/60 max-w-md">
          {['services', 'projects', 'messages'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold capitalize transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
              }`}
            >
              {tab === 'services' ? 'Servicios' : tab === 'projects' ? 'Proyectos' : 'Mensajes'}
            </button>
          ))}
        </div>

        {/* Formularios de Alta */}
        {activeTab === 'services' && (
          <form onSubmit={handleCreateService} className="bg-[#111827] border border-gray-800 p-6 rounded-2xl mb-8 space-y-4">
            <h3 className="text-lg font-bold text-blue-400">Agregar Nuevo Servicio</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input type="text" placeholder="Nombre" className="bg-[#1F2937] border border-gray-700 p-3 rounded-xl text-sm outline-none focus:border-blue-500" value={serviceForm.nombre} onChange={e => setServiceForm({...serviceForm, nombre: e.target.value})} required />
              <input type="number" placeholder="Precio" className="bg-[#1F2937] border border-gray-700 p-3 rounded-xl text-sm outline-none focus:border-blue-500" value={serviceForm.precio} onChange={e => setServiceForm({...serviceForm, precio: e.target.value})} required />
              <input type="file" className="bg-[#1F2937] border border-gray-700 p-2.5 rounded-xl text-sm file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:bg-blue-600 file:text-white" onChange={e => setImageFile(e.target.files[0])} />
            </div>
            <textarea placeholder="Descripción" className="w-full bg-[#1F2937] border border-gray-700 p-3 rounded-xl text-sm outline-none focus:border-blue-500 h-20" value={serviceForm.descripcion} onChange={e => setServiceForm({...serviceForm, descripcion: e.target.value})} required></textarea>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-colors">Guardar Servicio</button>
          </form>
        )}

        {activeTab === 'projects' && (
          <form onSubmit={handleCreateProject} className="bg-[#111827] border border-gray-800 p-6 rounded-2xl mb-8 space-y-4">
            <h3 className="text-lg font-bold text-blue-400">Agregar Nuevo Proyecto al Portfolio</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input type="text" placeholder="Título" className="bg-[#1F2937] border border-gray-700 p-3 rounded-xl text-sm outline-none focus:border-blue-500" value={projectForm.titulo} onChange={e => setProjectForm({...projectForm, titulo: e.target.value})} required />
              <input type="text" placeholder="URL GitHub" className="bg-[#1F2937] border border-gray-700 p-3 rounded-xl text-sm outline-none focus:border-blue-500" value={projectForm.url_github} onChange={e => setProjectForm({...projectForm, url_github: e.target.value})} />
              <input type="text" placeholder="URL Demo" className="bg-[#1F2937] border border-gray-700 p-3 rounded-xl text-sm outline-none focus:border-blue-500" value={projectForm.url_demo} onChange={e => setProjectForm({...projectForm, url_demo: e.target.value})} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <textarea placeholder="Descripción" className="md:col-span-2 bg-[#1F2937] border border-gray-700 p-3 rounded-xl text-sm outline-none focus:border-blue-500 h-20" value={projectForm.descripcion} onChange={e => setProjectForm({...projectForm, descripcion: e.target.value})} required></textarea>
              <input type="file" className="bg-[#1F2937] border border-gray-700 p-2.5 rounded-xl text-sm file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:bg-blue-600 file:text-white self-start" onChange={e => setImageFile(e.target.files[0])} />
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-colors">Guardar Proyecto</button>
          </form>
        )}

        {/* Listado de Datos / Tablas */}
        <div className="bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
          {loading ? (
            <div className="p-12 text-center text-gray-400 text-sm">Cargando registros...</div>
          ) : data.length === 0 ? (
            <div className="p-12 text-center text-gray-400 text-sm">No se encontraron registros en esta sección.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-900/50 border-b border-gray-800 text-xs font-bold uppercase text-gray-400 tracking-wider">
                    <th className="p-4">ID</th>
                    <th className="p-4">Detalle / Nombre</th>
                    <th className="p-4">{activeTab === 'messages' ? 'Asunto / Mensaje' : 'Información Extra'}</th>
                    <th className="p-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60 text-sm text-gray-300">
                  {data.map((item) => (
                    <tr key={item?.id ? `${activeTab}-${item.id}` : Math.random()} className="hover:bg-gray-900/20 transition-colors">
                      <td className="p-4 font-mono text-xs text-gray-500">{item?.id || 'N/A'}</td>
                      
                      {/* Celda de Detalles */}
                      <td className="p-4 font-semibold">
                        {activeTab === 'services' && (item?.nombre || 'Servicio sin nombre')}
                        {activeTab === 'projects' && (item?.titulo || item?.nombre || 'Proyecto sin título')}
                        {activeTab === 'messages' && (
                          <div>
                            <p>{item?.nombre_remitente || item?.nombre || 'Remitente Anónimo'}</p>
                            <p className="text-xs font-normal text-gray-500">{item?.email_remitente || item?.email || 'Sin email'}</p>
                          </div>
                        )}
                      </td>

                      {/* Celda de Información Extra Tolerante a Vacíos */}
                      <td className="p-4 text-gray-400 max-w-xs truncate">
                        {activeTab === 'services' && `$${item?.precio || '0'}`}
                        {activeTab === 'projects' && (item?.url_github || item?.url_demo || 'Sin enlaces cargados')}
                        {activeTab === 'messages' && (
                          <div className="flex items-center gap-2">
                            <span className="italic text-gray-500">
                              {item?.asunto && item.asunto.trim() !== "" ? item.asunto : '(Sin Asunto)'}
                            </span>
                            <button
                              onClick={() => setSelectedMessage(item)}
                              className="text-xs bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-lg hover:bg-blue-500/20 transition-all font-semibold"
                            >
                              Leer mensaje
                            </button>
                          </div>
                        )}
                      </td>

                      {/* Acciones */}
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDelete(item?.id)}
                          className="text-xs bg-red-500/10 text-red-400 px-3 py-1.5 rounded-xl hover:bg-red-500/20 transition-all font-bold"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal para leer Mensajes en profundidad */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-[#161B22] border border-gray-800 p-6 rounded-2xl max-w-lg w-full shadow-2xl text-left">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] bg-blue-500/10 text-blue-400 font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md">
                  Mensaje Recibido
                </span>
                <h4 className="text-xl font-bold text-gray-100 mt-2">
                  {selectedMessage?.asunto && selectedMessage.asunto.trim() !== "" ? selectedMessage.asunto : '(Sin Asunto)'}
                </h4>
              </div>
              <button 
                onClick={() => setSelectedMessage(null)}
                className="text-gray-500 hover:text-white text-sm bg-gray-800 p-1.5 rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="border-t border-b border-gray-800 py-3 mb-4 text-xs text-gray-400 space-y-1">
              <p><strong className="text-gray-300">Remitente:</strong> {selectedMessage?.nombre_remitente || selectedMessage?.nombre || 'N/A'}</p>
              <p><strong className="text-gray-300">Email:</strong> {selectedMessage?.email_remitente || selectedMessage?.email || 'N/A'}</p>
            </div>

            <div className="bg-[#0B0F1A] p-4 rounded-xl border border-gray-800 max-h-56 overflow-y-auto">
              <p className="text-gray-300 text-sm whitespace-pre-wrap leading-relaxed">
                {selectedMessage?.mensaje || selectedMessage?.texto || 'Contenido vacío o sin texto.'}
              </p>
            </div>

            <button
              onClick={() => setSelectedMessage(null)}
              className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
            >
              Cerrar Ventana
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
