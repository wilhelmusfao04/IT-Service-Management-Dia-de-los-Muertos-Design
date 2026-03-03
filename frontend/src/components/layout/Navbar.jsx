import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { User, Sparkles } from 'lucide-react';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="px-8 py-4 sticky top-0 z-20 border-b border-orange-500/20"
            style={{ background: 'linear-gradient(90deg, rgba(26,26,46,0.95), rgba(22,33,62,0.95))' }}>
      {/* Papel Picado effect */}
      <div className="absolute bottom-0 left-0 right-0 papel-picado opacity-50"></div>
      
      <div className="flex items-center justify-between relative">
        <div className="flex items-center gap-3">
          <span className="text-2xl float-skull">🌼</span>
          <div>
            <h2 className="text-lg font-semibold" style={{ color: '#FFF8DC' }}>
              ¡Bienvenido al ITSM Dashboard!
            </h2>
            <p className="text-xs" style={{ color: '#FF9F1C' }}>
              Celebra la vida, gestiona los incidentes 💀
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Decorative candles */}
          <div className="hidden md:flex items-center gap-2 text-xl">
            <span className="animate-pulse">🕯️</span>
            <span className="animate-pulse" style={{ animationDelay: '0.5s' }}>🕯️</span>
          </div>
          
          {/* User info */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl"
               style={{ background: 'linear-gradient(135deg, rgba(255,107,53,0.2), rgba(255,20,147,0.2))' }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, #FF6B35, #FF1493)' }}>
              <span className="text-lg">💀</span>
            </div>
            <div>
              <p className="text-sm font-medium" style={{ color: '#FFF8DC' }}>{user?.name || 'Visitante'}</p>
              <p className="text-xs" style={{ color: '#FFD700' }}>Online 🌟</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
