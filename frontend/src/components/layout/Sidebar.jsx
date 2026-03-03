import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LayoutDashboard, AlertTriangle, FileQuestion, LogOut } from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', emoji: '💀' },
  { path: '/incidents', icon: AlertTriangle, label: 'Incidents', emoji: '🔥' },
  { path: '/problems', icon: FileQuestion, label: 'Problems', emoji: '🌸' }
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 fixed left-0 top-0 bottom-0 flex flex-col" 
           style={{ background: 'linear-gradient(180deg, #1A1A2E 0%, #16213E 100%)' }}>
      
      {/* Papel Picado Top Border */}
      <div className="papel-picado"></div>
      
      {/* Logo Section */}
      <div className="p-6 border-b border-orange-500/30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center float-skull"
               style={{ background: 'linear-gradient(135deg, #FF6B35, #FF1493)' }}>
            <span className="text-2xl">💀</span>
          </div>
          <div>
            <h1 className="font-bold text-xl" style={{ fontFamily: 'Creepster, cursive', color: '#FFF8DC' }}>
              ITSM
            </h1>
            <p className="text-xs" style={{ color: '#FF9F1C' }}>
              Día de los Muertos 🌼
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Skulls */}
      <div className="flex justify-center gap-2 py-3 border-b border-purple-500/30">
        <span className="text-lg opacity-60">🌺</span>
        <span className="text-lg opacity-80">💀</span>
        <span className="text-lg opacity-60">🌺</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-2 px-3">
          {navItems.map(({ path, icon: Icon, label, emoji }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'border-l-4 border-orange-500 shadow-lg' 
                      : 'hover:bg-purple-900/30'
                  }`
                }
                style={({ isActive }) => ({
                  background: isActive ? 'linear-gradient(90deg, rgba(255,107,53,0.3), rgba(255,20,147,0.2))' : '',
                  color: isActive ? '#FFD700' : 'rgba(255,248,220,0.7)'
                })}
              >
                <Icon className="w-5 h-5" />
                <span className="flex-1">{label}</span>
                <span className="text-sm">{emoji}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Decorative Marigolds */}
      <div className="px-6 py-4 text-center">
        <div className="flex justify-center gap-1 text-xl">
          🌼🌸🌼🌸🌼
        </div>
        <p className="text-xs mt-2" style={{ color: 'rgba(255,159,28,0.6)' }}>Recuerda a los que se fueron</p>
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-orange-500/30">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl transition-all duration-300 hover:bg-red-900/30"
          style={{ color: '#DC143C' }}
        >
          <LogOut className="w-5 h-5" />
          <span>Salir</span>
          <span className="ml-auto">👋</span>
        </button>
      </div>
      
      {/* Papel Picado Bottom Border */}
      <div className="papel-picado transform rotate-180"></div>
    </aside>
  );
}
