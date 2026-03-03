import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(username, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
         style={{ background: 'linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)' }}>
      
      {/* Floating decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="absolute top-10 left-10 text-4xl float-skull opacity-30">💀</span>
        <span className="absolute top-20 right-20 text-3xl float-skull opacity-20" style={{ animationDelay: '1s' }}>🌼</span>
        <span className="absolute bottom-20 left-20 text-3xl float-skull opacity-20" style={{ animationDelay: '0.5s' }}>🌺</span>
        <span className="absolute bottom-10 right-10 text-4xl float-skull opacity-30" style={{ animationDelay: '1.5s' }}>💀</span>
        <span className="absolute top-1/2 left-5 text-2xl float-skull opacity-20">🕯️</span>
        <span className="absolute top-1/3 right-5 text-2xl float-skull opacity-20" style={{ animationDelay: '0.7s' }}>🕯️</span>
      </div>

      {/* Login Card */}
      <div className="muertos-card p-8 w-full max-w-md relative z-10">
        {/* Top decoration */}
        <div className="flex justify-center -mt-16 mb-6">
          <div className="w-24 h-24 rounded-full flex items-center justify-center float-skull"
               style={{ 
                 background: 'linear-gradient(135deg, #FF6B35, #FF1493)',
                 boxShadow: '0 0 30px rgba(255,107,53,0.5)'
               }}>
            <span className="text-5xl">💀</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold glow-text" style={{ fontFamily: 'Creepster, cursive', color: '#FFF8DC' }}>
            ITSM Dashboard
          </h1>
          <p className="mt-2" style={{ color: '#FF9F1C' }}>
            🌼 Día de los Muertos Edition 🌼
          </p>
          <div className="flex justify-center gap-2 mt-3 text-xl">
            🌺💀🌺💀🌺
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 rounded-lg border-2"
               style={{ 
                 background: 'rgba(220,20,60,0.2)', 
                 borderColor: '#DC143C',
                 color: '#FF6B6B'
               }}>
            💀 {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#FFD700' }}>
              🌸 Usuario
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="muertos-input w-full"
              placeholder="Ingresa tu usuario"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#FFD700' }}>
              🔐 Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="muertos-input w-full"
              placeholder="Ingresa tu contraseña"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="muertos-btn w-full py-3 text-lg"
          >
            {loading ? '⏳ Cargando...' : '💀 Entrar'}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm" style={{ color: 'rgba(255,248,220,0.6)' }}>
            Usa cualquier usuario y contraseña para demo
          </p>
          <div className="flex justify-center gap-2 mt-4 text-2xl">
            🕯️🌼🕯️
          </div>
          <p className="text-xs mt-2" style={{ color: 'rgba(255,159,28,0.5)' }}>
            "La muerte es democrática, ya que a fin de cuentas, güera, morena, rica o pobre, toda la gente acaba siendo calavera"
          </p>
        </div>
      </div>
    </div>
  );
}
