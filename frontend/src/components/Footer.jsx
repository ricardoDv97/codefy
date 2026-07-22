import React, { useState } from 'react';
import logo from '../assets/logoCodefy.webp';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [modalConfig, setModalConfig] = useState({ isOpen: false, title: '', content: null });

  const openModal = (type) => {
    let title = '';
    let content = null;

    switch (type) {
      case 'terminos':
        title = 'Términos y Condiciones de Uso';
        content = (
          <div className="space-y-3 text-left">
            <p><strong>1. Objeto y Aceptación:</strong> El presente documento regula el uso de la plataforma web de <strong>C&lt;&gt;defy</strong>, con domicilio en Posadas, Misiones, Argentina. El acceso implica la aceptación plena de estos términos.</p>
            <p><strong>2. Propiedad Intelectual:</strong> Todos los contenidos, marcas, logos y diseños del sitio son propiedad exclusiva de <strong>C&lt;&gt;defy</strong> o de sus licenciantes, protegidos por la Ley N° 11.723 de Propiedad Intelectual en Argentina.</p>
            <p><strong>3. Limitación de Responsabilidad:</strong> Realizamos los máximos esfuerzos tecnológicos para mantener el sitio libre de fallas; sin embargo, no nos responsabilizamos por caídas del servicio de hosting o problemas ajenos a nuestra infraestructura directa.</p>
            <p><strong>4. Jurisdicción:</strong> Cualquier controversia derivada del uso del sitio será sometida a los Tribunales Ordinarios de la Ciudad de Posadas, Provincia de Misiones, renunciando a cualquier otro fuero.</p>
          </div>
        );
        break;

      case 'privacidad':
        title = 'Política de Privacidad (Ley N° 25.326)';
        content = (
          <div className="space-y-3 text-left">
            <p><strong>1. Responsable del Tratamiento:</strong> En cumplimiento de la Ley N° 25.326 de Protección de Datos Personales de la República Argentina, <strong>C&lt;&gt;defy</strong> informa que los datos recolectados mediante formularios se almacenan en una base automatizada de uso interno exclusivo.</p>
            <p><strong>2. Finalidad:</strong> La información recolectada tiene como única finalidad responder consultas comerciales, presupuestar desarrollos a medida y gestionar proyectos. No compartimos, vendemos ni cedemos sus datos a terceros bajo ningún concepto.</p>
            <p><strong>3. Derechos ARCO:</strong> El titular tiene la facultad de ejercer el derecho de acceso, rectificación, actualización y supresión de sus datos de forma gratuita enviando un correo a <code>info@codefactory.com</code>.</p>
          </div>
        );
        break;

      case 'alcance':
        title = 'Gestión de Alcance y Requerimientos';
        content = (
          <div className="space-y-3 text-left">
            <p><strong>Línea Base del Proyecto:</strong> Todo desarrollo se desglosa en un listado inicial de requerimientos acordados. Cualquier funcionalidad adicional no especificada explícitamente por escrito se considerará fuera de alcance.</p>
            <p><strong>Control de Cambios:</strong> Las solicitudes de cambios o nuevas funciones pasarán por un análisis de impacto técnico y requerirán un presupuesto anexo firmado por el cliente antes de ser implementadas.</p>
            <p><strong>Exclusiones Estándar:</strong> Salvo que se acuerde lo contrario, los servicios de desarrollo no incluyen la adquisición de hosting, dominios ni licencias de APIs comerciales de terceros.</p>
          </div>
        );
        break;

      case 'propiedad':
        title = 'Propiedad Intelectual y Licenciamiento';
        content = (
          <div className="space-y-3 text-left">
            <p><strong>Transferencia de Propiedad:</strong> Tras la cancelación total de los honorarios fijados, se transfiere formalmente al cliente la Propiedad Intelectual y Comercial sobre el código final del desarrollo a medida.</p>
            <p><strong>Derecho de Atribución:</strong> <strong>C&lt;&gt;defy</strong> se reserva el derecho perpetuo de incluir capturas de pantalla, descripciones técnicas y el nombre del proyecto en su portafolio de Casos de Éxito.</p>
            <p><strong>Librerías de Terceros:</strong> Se garantiza el uso adecuado y seguro de componentes Open Source bajo sus respectivas licencias vigentes (MIT, Apache, GPL).</p>
          </div>
        );
        break;

      case 'soporte':
        title = 'Garantía de Soporte y Mantenimiento';
        content = (
          <div className="space-y-3 text-left">
            <p><strong>Garantía Técnica:</strong> Se otorgan 30 días naturales posteriores al lanzamiento en producción para resolver sin costo errores de programación (bugs), fallas en bases de datos o desajustes visuales inesperados.</p>
            <p><strong>Exclusiones de Garantía:</strong> No se cubren fallas ocasionadas por mal uso del servidor por parte del cliente, ataques externos o modificaciones de APIs de terceros (ej. pasarelas de pago).</p>
            <p><strong>Acuerdos de Servicio (SLA):</strong> Compromiso de respuesta inferior a 4 horas para incidentes críticos que impidan la operación del negocio, y menor a 24 horas para incidencias leves.</p>
          </div>
        );
        break;

      default:
        return;
    }

    setModalConfig({ isOpen: true, title, content });
  };

  return (
    <footer className="bg-[#0B0F1A] border-t border-gray-800 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Logo Agrandado y Propósito */}
        <div className="md:col-span-2">
          <div className="flex items-center mb-6">
            <img src={logo} alt="Logo Codefy" className="h-28 w-auto object-contain" />
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            Especialistas en transformar procesos complejos en software intuitivo. 
            En <strong>C&lt;&gt;defy</strong> desarrollamos soluciones escalables con React, PHP, Java y arquitecturas modernas 
            para potenciar tu presencia digital.
          </p>
        </div>

        {/* Enlaces Legales */}
        <div>
          <h4 className="font-bold mb-4 text-white uppercase text-xs tracking-widest">Información Legal</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <button onClick={() => openModal('terminos')} className="hover:text-blue-500 transition text-left">
                Términos y Condiciones
              </button>
            </li>
            <li>
              <button onClick={() => openModal('privacidad')} className="hover:text-blue-500 transition text-left">
                Política de Privacidad
              </button>
            </li>
            <li>
              <button onClick={() => openModal('alcance')} className="hover:text-blue-500 transition text-left">
                Gestión de Alcance
              </button>
            </li>
            <li>
              <button onClick={() => openModal('propiedad')} className="hover:text-blue-500 transition text-left">
                Propiedad Intelectual
              </button>
            </li>
            <li>
              <button onClick={() => openModal('soporte')} className="hover:text-blue-500 transition text-left">
                Soporte y Garantía
              </button>
            </li>
          </ul>
        </div>

        {/* Redes y Contacto */}
        <div>
          <h4 className="font-bold mb-4 text-white uppercase text-xs tracking-widest">Contacto Directo</h4>
          <p className="text-gray-400 text-sm mb-4">info@codefactory.com</p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-gray-800/50 flex items-center justify-center rounded-lg hover:bg-blue-600 transition-colors text-white">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800/50 flex items-center justify-center rounded-lg hover:bg-gray-700 transition-colors text-white">
              <i className="fab fa-github"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <p className="text-gray-500 text-xs">
          © {currentYear} Codefy Solutions. Todos los derechos reservados.
        </p>
        <p className="text-gray-600 text-xs italic">
          Posadas, Misiones, Argentina.
        </p>
      </div>

      {/* Modal de Información Legal */}
      {modalConfig.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setModalConfig({ ...modalConfig, isOpen: false })}
          ></div>
          <div className="relative bg-[#161B22] border border-gray-800 p-8 rounded-2xl max-w-lg w-full shadow-2xl animate-fadeIn">
            <button 
              onClick={() => setModalConfig({ ...modalConfig, isOpen: false })}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-blue-500 mb-4">{modalConfig.title}</h3>
            <div className="text-gray-300 text-sm leading-relaxed max-h-96 overflow-y-auto pr-2">
              {modalConfig.content}
              <p className="text-[10px] text-gray-500 italic mt-6 border-t border-gray-800/60 pt-3">
                * Documento legal corporativo de <strong>C&lt;&gt;defy</strong>. Su validez rige para todo desarrollo activo y consultas web.
              </p>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;