import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ nombre: '', email: '', asunto: '', mensaje: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost/CodeFactorySolutions/Backend/index.php?route=contact', {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: { 'Content-Type': 'application/json' }
    });
    const result = await response.json();
    if (result.status === 'success') {
      setStatus('¡Mensaje enviado con éxito! Nos contactaremos pronto.');
      setFormData({ nombre: '', email: '', asunto: '', mensaje: '' });
    }
  };

  return (
    <section id="contacto-form" className="bg-[#111827] py-20 px-10 border-t border-gray-800 scroll-mt-20">
      <div className="max-w-3xl mx-auto bg-[#1F2937] p-10 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">¿Tienes un <span className="text-[#3B82F6]">Proyecto</span> en mente?</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" placeholder="Tu Nombre" 
            className="w-full p-4 rounded-xl bg-[#111827] border border-gray-700 text-white focus:border-[#3B82F6] outline-none"
            onChange={(e) => setFormData({...formData, nombre: e.target.value})}
            value={formData.nombre} required
          />
          <input 
            type="email" placeholder="Tu Email" 
            className="w-full p-4 rounded-xl bg-[#111827] border border-gray-700 text-white focus:border-[#3B82F6] outline-none"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            value={formData.email} required
          />
          <textarea 
            placeholder="Cuéntanos sobre tu idea..." rows="4"
            className="w-full p-4 rounded-xl bg-[#111827] border border-gray-800 text-white focus:border-[#3B82F6] outline-none"
            onChange={(e) => setFormData({...formData, mensaje: e.target.value})}
            value={formData.mensaje} required
          ></textarea>
          <button type="submit" className="w-full bg-[#3B82F6] py-4 rounded-xl text-white font-bold hover:bg-blue-600 transition-colors">
            Enviar Propuesta
          </button>
        </form>
        {status && <p className="mt-4 text-[#3B82F6] text-center font-medium">{status}</p>}
      </div>
    </section>
  );
};

export default ContactForm;