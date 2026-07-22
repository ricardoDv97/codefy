import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; // Importamos el decodificador que instalaste

function AuthScreen({ onAuthSuccess }) { // Corregido: Usamos onAuthSuccess para coincidir con App.jsx
  const [mode, setMode] = useState('login'); // 'login', 'register', 'forgot', 'reset'
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [resetToken, setResetToken] = useState('');

  const API_BASE = 'http://localhost/CodeFactorySolutions/Backend/index.php';

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const view = params.get('view');
    const token = params.get('token');
    if (view === 'reset-password' && token) {
      setMode('reset');
      setResetToken(token);
    }
  }, []);

  useEffect(() => {
    /* global google */
    if (window.google && (mode === 'login' || mode === 'register')) {
      google.accounts.id.initialize({
        client_id: "508958590125-arp5b9kl1gc5k6vvgl8eaaiqq95l257v.apps.googleusercontent.com",
        callback: handleGoogleCredentialResponse
      });
      google.accounts.id.renderButton(
        document.getElementById("googleBtn"),
        { theme: "dark", size: "large", width: "100%" }
      );
    }
  }, [mode]);

  const handleGoogleCredentialResponse = async (response) => {
    try {
      // 1. Obtenemos el token JWT y lo decodificamos en el cliente
      const credentialToken = response.credential;
      const decoded = jwtDecode(credentialToken);
      
      const userData = {
        id: decoded.sub, // ID de Google
        nombre: decoded.name,
        email: decoded.email,
        rol: 'cliente' // Rol por defecto
      };

      // 2. Opcional pero recomendado: Enviamos al backend para registrar/iniciar en la DB
      try {
        const res = await fetch(`${API_BASE}?route=google-login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ credential: credentialToken })
        });
        const data = await res.json();
        
        if (data.status === 'success' && data.user) {
          userData.rol = data.user.rol || 'cliente';
          userData.id = data.user.id || decoded.sub;
        }
      } catch (backendError) {
        console.warn("No se pudo conectar al backend para persistir la cuenta, se usará sesión local:", backendError);
      }

      // 3. Guardamos sesión en local y notificamos a App.jsx
      localStorage.setItem('user', JSON.stringify(userData));
      alert(`¡Bienvenido, ${userData.nombre}!`);
      onAuthSuccess(userData);

    } catch (error) {
      console.error("Error procesando login de Google:", error);
      alert("Hubo un error al procesar el inicio de sesión con tu cuenta de Google.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let route = mode === 'login' ? 'login' : 'register';
    
    if (mode === 'register' && !acceptedTerms) {
      alert("Debes aceptar los términos y condiciones obligatoriamente.");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}?route=${route}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password })
      });
      const data = await res.json();
      alert(data.message);
      if (data.status === 'success') {
        if (mode === 'login') {
          // Guardamos en el localStorage la sesión manual exitosa
          localStorage.setItem('user', JSON.stringify(data.user));
          onAuthSuccess(data.user);
        } else {
          setMode('login'); // Cuenta creada, pasa a login
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleRequestReset = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}?route=password-reset/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    alert(data.message);
    if (data.status === 'success') setMode('login');
  };

  const handleConfirmReset = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_BASE}?route=password-reset/confirm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: resetToken, password })
    });
    const data = await res.json();
    alert(data.message);
    if (data.status === 'success') {
      window.history.pushState({}, document.title, "/");
      setMode('login');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F1A] px-4 animate-fadeIn">
      <div className="w-full max-w-md bg-[#111827] border border-gray-800 p-8 rounded-2xl shadow-2xl">
        
        {/* TÍTULO CAMBIANTE SEGÚN EL MODO */}
        <h2 className="text-2xl font-extrabold text-center text-white mb-6">
          {mode === 'login' && 'Iniciar Sesión en C<>defy'}
          {mode === 'register' && 'Crear Cuenta en C<>defy'}
          {mode === 'forgot' && 'Recuperar Contraseña'}
          {mode === 'reset' && 'Ingresar Nueva Contraseña'}
        </h2>

        {/* MODO: LOGIN O REGISTRO */}
        {(mode === 'login' || mode === 'register') && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase">Nombre Completo</label>
                <input type="text" className="w-full bg-[#1F2937] border border-gray-700 p-3 rounded-xl mt-1 text-white text-sm outline-none focus:border-blue-500 transition-colors" value={nombre} onChange={e => setNombre(e.target.value)} required />
              </div>
            )}
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">Email</label>
              <input type="email" className="w-full bg-[#1F2937] border border-gray-700 p-3 rounded-xl mt-1 text-white text-sm outline-none focus:border-blue-500 transition-colors" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">Contraseña</label>
              <input type="password" className="w-full bg-[#1F2937] border border-gray-700 p-3 rounded-xl mt-1 text-white text-sm outline-none focus:border-blue-500 transition-colors" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>

            {/* CHECKBOX CONDICIONAL SOLO EN REGISTRO */}
            {mode === 'register' && (
              <div className="flex items-start gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="terms" 
                  className="mt-1 accent-blue-500 cursor-pointer" 
                  checked={acceptedTerms} 
                  onChange={e => setAcceptedTerms(e.target.checked)} 
                />
                <label htmlFor="terms" className="text-xs text-gray-400 select-none cursor-pointer">
                  Acepto los <span className="text-blue-400 underline">Términos, Condiciones</span> y las <span className="text-blue-400 underline">Políticas de Privacidad</span> de Code Factory Solutions.
                </label>
              </div>
            )}

            {mode === 'login' && (
              <div className="text-right">
                <button type="button" onClick={() => setMode('forgot')} className="text-xs text-blue-400 hover:underline">¿Olvidaste tu contraseña?</button>
              </div>
            )}

            <button 
              type="submit" 
              disabled={mode === 'register' && !acceptedTerms}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-all text-white ${
                mode === 'register' && !acceptedTerms 
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed opacity-50' 
                  : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20'
              }`}
            >
              {mode === 'login' ? 'Ingresar' : 'Registrarse'}
            </button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-800"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-xs uppercase font-bold">O continuar con</span>
              <div className="flex-grow border-t border-gray-800"></div>
            </div>

            {/* BOTÓN OAUTH GOOGLE DE INITIALIZE */}
            <div id="googleBtn" className="w-full"></div>

            <p className="text-center text-xs text-gray-400 mt-4">
              {mode === 'login' ? '¿No tenés cuenta?' : '¿Ya tenés cuenta?'} {' '}
              <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="text-blue-400 font-bold hover:underline">
                {mode === 'login' ? 'Registrate acá' : 'Iniciá Sesión'}
              </button>
            </p>
          </form>
        )}

        {/* MODO: OLVIDÉ MI CONTRASEÑA */}
        {mode === 'forgot' && (
          <form onSubmit={handleRequestReset} className="space-y-4">
            <p className="text-xs text-gray-400">Te enviaremos un correo electrónico seguro con un enlace de un solo uso para restablecer tu contraseña.</p>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">Tu Email Registrado</label>
              <input type="email" className="w-full bg-[#1F2937] border border-gray-700 p-3 rounded-xl mt-1 text-white text-sm outline-none focus:border-blue-500" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-600/20">
              Enviar enlace de recuperación
            </button>
            <div className="text-center mt-2">
              <button type="button" onClick={() => setMode('login')} className="text-xs text-gray-400 hover:underline">Volver al Login</button>
            </div>
          </form>
        )}

        {/* MODO: REESTABLECER TRAS CLICK EN EMAIL */}
        {mode === 'reset' && (
          <form onSubmit={handleConfirmReset} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase">Nueva Contraseña</label>
              <input type="password" className="w-full bg-[#1F2937] border border-gray-700 p-3 rounded-xl mt-1 text-white text-sm outline-none focus:border-blue-500" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/20">
              Guardar nueva contraseña
            </button>
          </form>
        )}

      </div>
    </div>
  );
}

export default AuthScreen;