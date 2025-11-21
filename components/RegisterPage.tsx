// components/RegisterPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SCHOOL_LOGO_URL, APP_TITLE } from '../constants';
import { useAppStore } from '../src/store'; // Import the Zustand store

/**
 * `RegisterPage` component for user registration.
 * Displays a school logo, takes username and password, and attempts to register a new user.
 */
const RegisterPage: React.FC = () => {
  const handleRegister = useAppStore((state) => state.handleRegister);
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [name, setName] = useState<string>(''); // New state for name
  const [email, setEmail] = useState<string>(''); // New state for email
  const [phone, setPhone] = useState<string>(''); // New state for phone
  const [error, setError] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false); // State for password visibility
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await handleRegister({ username, password, name, email, phone }); // Include new fields
      navigate('/login'); // Redirect to login page after successful registration
    } catch (err) {
      setError('Error al registrar el usuario. Por favor, intente de nuevo.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 hover:scale-105">
        <div className="flex flex-col items-center mb-6">
          <img src={SCHOOL_LOGO_URL} alt="Logo de la Unidad Escolar" className="w-24 h-24 mb-4" aria-label="Logo de la escuela" />
          <h1 className="text-3xl font-extrabold text-gray-800 mb-2">{APP_TITLE}</h1>
          <p className="text-gray-600 text-lg">Registro de Usuario</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-gray-700 text-sm font-semibold mb-2">
              Nombre Completo:
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ingrese su nombre completo"
              required
              aria-label="Nombre completo"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-2">
              Correo Electrónico:
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Ingrese su correo electrónico"
              required
              aria-label="Correo electrónico"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-gray-700 text-sm font-semibold mb-2">
              Número de Teléfono (Opcional):
            </label>
            <input
              type="tel"
              id="phone"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ingrese su número de teléfono"
              aria-label="Número de teléfono"
            />
          </div>
          <div>
            <label htmlFor="username" className="block text-gray-700 text-sm font-semibold mb-2">
              Nombre de Usuario:
            </label>
            <input
              type="text"
              id="username"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ingrese su usuario"
              required
              aria-label="Nombre de usuario"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-gray-700 text-sm font-semibold mb-2">
              Contraseña:
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingrese su contraseña"
                required
                aria-label="Contraseña"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 text-gray-600 hover:text-gray-900 focus:outline-none"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                title={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? (
                  // Eye with slash icon
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.622A42.507 42.507 0 0 0 7.87 10.5h1.248c.174 0 .347.03.515.09a2.5 2.5 0 0 1 2.218 2.219c.06.168.09.341.09.515v1.248c0 .252.065.497.185.727L14.777 21.6H17.25c2.474 0 4.542-1.895 4.756-4.373a48.337 48.337 0 0 0-3.328-8.973H21L21.493 2.5C18.618 2.923 15.666 4 12 4c-1.554 0-3.048.243-4.473.693L13.5 12.5H12l-7.5-7.5M4.808 8.622L4 7.6H2.5" />
                  </svg>
                ) : (
                  // Open eye icon
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-sm text-center" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform transition duration-300 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75"
          >
            Registrarse
          </button>
          <p className="text-center text-gray-600 text-sm mt-4">
            ¿Ya tienes una cuenta?{' '}
            <a href="/login" className="text-blue-600 hover:underline font-semibold">
              Inicia sesión aquí
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;