import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { statsApi, incidentsApi } from '../../services/api';
import { AlertTriangle, FileQuestion, CheckCircle, Clock, Flame, Skull } from 'lucide-react';

export default function DashboardHome() {
  const [stats, setStats] = useState(null);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, incidentsRes] = await Promise.all([
        statsApi.getStats(),
        incidentsApi.getAll()
      ]);
      setStats(statsRes.data);
      setIncidents(incidentsRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved': return <span className="text-lg">✅</span>;
      case 'in-progress': return <span className="text-lg">🔥</span>;
      default: return <span className="text-lg">💀</span>;
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high': return 'muertos-badge-orange';
      case 'medium': return 'muertos-badge-yellow';
      default: return 'muertos-badge-turquoise';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <span className="text-6xl float-skull">💀</span>
          <p className="mt-4" style={{ color: '#FF9F1C' }}>Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <span className="text-4xl float-skull">💀</span>
        <div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'Creepster, cursive', color: '#FFF8DC' }}>
            Dashboard
          </h1>
          <p style={{ color: '#FF9F1C' }}>🌼 Resumen del estado de servicios IT 🌼</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Incidents */}
        <div className="muertos-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm" style={{ color: '#FF9F1C' }}>Total Incidents</p>
              <p className="text-3xl font-bold mt-1" style={{ color: '#FFF8DC' }}>{stats?.incidents?.total || 0}</p>
            </div>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, #FF6B35, #DC143C)' }}>
              <span className="text-3xl">🔥</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-orange-500/30">
            <span className="text-xs" style={{ color: 'rgba(255,248,220,0.6)' }}>Todos los incidentes 💀</span>
          </div>
        </div>

        {/* Open Incidents */}
        <div className="muertos-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm" style={{ color: '#FF9F1C' }}>Incidents Abiertos</p>
              <p className="text-3xl font-bold mt-1" style={{ color: '#FFF8DC' }}>{stats?.incidents?.open || 0}</p>
            </div>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, #FF1493, #8B008B)' }}>
              <span className="text-3xl">💀</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-pink-500/30">
            <span className="text-xs" style={{ color: 'rgba(255,248,220,0.6)' }}>Necesitan atención 🌺</span>
          </div>
        </div>

        {/* Total Problems */}
        <div className="muertos-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm" style={{ color: '#FF9F1C' }}>Total Problems</p>
              <p className="text-3xl font-bold mt-1" style={{ color: '#FFF8DC' }}>{stats?.problems?.total || 0}</p>
            </div>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, #FFD700, #FF9F1C)' }}>
              <span className="text-3xl">🌼</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-yellow-500/30">
            <span className="text-xs" style={{ color: 'rgba(255,248,220,0.6)' }}>Problemas registrados 🌸</span>
          </div>
        </div>

        {/* Resolved */}
        <div className="muertos-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm" style={{ color: '#FF9F1C' }}>Resueltos</p>
              <p className="text-3xl font-bold mt-1" style={{ color: '#FFF8DC' }}>{stats?.incidents?.resolved || 0}</p>
            </div>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, #40E0D0, #008B8B)' }}>
              <span className="text-3xl">✨</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-teal-500/30">
            <span className="text-xs" style={{ color: 'rgba(255,248,220,0.6)' }}>Descansen en paz 🕯️</span>
          </div>
        </div>
      </div>

      {/* Recent Incidents */}
      <div className="muertos-card">
        <div className="p-6 border-b border-orange-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔥</span>
            <h2 className="text-lg font-semibold" style={{ color: '#FFF8DC' }}>Incidentes Recientes</h2>
          </div>
          <Link to="/incidents" className="text-sm hover:underline flex items-center gap-2" style={{ color: '#FF9F1C' }}>
            Ver Todos 💀
          </Link>
        </div>
        <div className="divide-y divide-orange-500/20">
          {incidents.length === 0 ? (
            <div className="p-8 text-center">
              <span className="text-4xl">🌺</span>
              <p className="mt-2" style={{ color: 'rgba(255,248,220,0.6)' }}>No hay incidentes - ¡Celebremos!</p>
            </div>
          ) : (
            incidents.map((incident) => (
              <div key={incident.id} 
                   className="p-4 flex items-center gap-4 transition-all duration-300 hover:bg-purple-900/20">
                {getStatusIcon(incident.status)}
                <div className="flex-1">
                  <p className="font-medium" style={{ color: '#FFF8DC' }}>{incident.title}</p>
                  <p className="text-sm" style={{ color: 'rgba(255,159,28,0.7)' }}>{incident.id} • {incident.category}</p>
                </div>
                <span className={`muertos-badge ${getPriorityBadge(incident.priority)}`}>
                  {incident.priority}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer decoration */}
      <div className="text-center py-4">
        <div className="flex justify-center gap-2 text-2xl">
          🌼💀🌺💀🌼💀🌺💀🌼
        </div>
        <p className="text-xs mt-2" style={{ color: 'rgba(255,159,28,0.4)' }}>
          "Mientras seas recordado, nunca morirás"
        </p>
      </div>
    </div>
  );
}
