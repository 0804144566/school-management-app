// components/LoginPage.tsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import { SCHOOL_LOGO_URL, APP_TITLE } from '../constants';
import { useAppStore } from '../src/store'; // Import the Zustand store

/**
 * `LoginPage` component for user authentication.
 * Displays a school logo, takes username and password, and attempts to log in.
 */
const LoginPage: React.FC = () => {
  const handleLogin = useAppStore((state) => state.handleLogin);
  const token = useAppStore((state) => state.token);
  const loggedInUserRole = useAppStore((state) => state.loggedInUserRole);
  const navigate = useNavigate();

  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false); // New state for password visibility

  // Helper to determine default path based on role
  const getDefaultPathForRole = (role: UserRole | null) => {
    switch (role) {
      case UserRole.TEACHER:
        return '/manage-grades';
      case UserRole.PARENT:
        return '/view-progress';
      case UserRole.ADMIN:
        return '/admin-dashboard';
      case UserRole.DEVELOPER:
        return '/developer-tools';
      default:
        return '/login';
    }
  };

  // Effect to redirect if already logged in
  useEffect(() => {
    if (token && loggedInUserRole) {
      navigate(getDefaultPathForRole(loggedInUserRole), { replace: true });
    }
  }, [token, loggedInUserRole, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await handleLogin({ username, password });
    } catch (err) {
      setError('Credenciales incorrectas. Por favor, intente de nuevo.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 hover:scale-105">
        <div className="flex flex-col items-center mb-6">
          <img src={SCHOOL_LOGO_URL} alt="Logo de la Unidad Escolar" className="w-24 h-24 mb-4" aria-label="Logo de la escuela" />
          <h1 className="text-3xl font-extrabold text-gray-800 mb-2">{APP_TITLE}</h1>
          <p className="text-gray-600 text-lg">Inicio de Sesión</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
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
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform transition duration-300 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
          >
            Iniciar Sesión
          </button>
          <p className="text-center text-gray-600 text-sm mt-4">
            ¿No tienes una cuenta?{' '}
            <Link to="/register" className="text-blue-600 hover:underline font-semibold">
              Regístrate aquí
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;