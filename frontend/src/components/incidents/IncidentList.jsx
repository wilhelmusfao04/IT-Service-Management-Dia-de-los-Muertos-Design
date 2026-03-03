import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { incidentsApi } from '../../services/api';
import { AlertTriangle, Plus, Search, RefreshCw, Eye } from 'lucide-react';

export default function IncidentList() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'General',
    assignee: ''
  });

  useEffect(() => {
    fetchIncidents();
  }, []);

  const fetchIncidents = async () => {
    setLoading(true);
    try {
      const response = await incidentsApi.getAll();
      setIncidents(response.data);
    } catch (error) {
      console.error('Error fetching incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await incidentsApi.create({ ...formData, status: 'open' });
      setShowForm(false);
      setFormData({ title: '', description: '', priority: 'medium', category: 'General', assignee: '' });
      fetchIncidents();
    } catch (error) {
      console.error('Error creating incident:', error);
    }
  };

  const getStatusEmoji = (status) => {
    switch (status) {
      case 'resolved': return '✅';
      case 'in-progress': return '🔥';
      default: return '💀';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high': return 'muertos-badge-high';
      case 'medium': return 'muertos-badge-medium';
      default: return 'muertos-badge-low';
    }
  };

  const filteredIncidents = incidents.filter(inc =>
    inc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inc.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="text-3xl">💀</span>
            <span className="glow-text">Los Incidentes</span>
            <span className="text-3xl">🔥</span>
          </h1>
          <p className="text-muertos-marigold">Gestionar incidentes de TI</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchIncidents}
            className="muertos-btn flex items-center gap-2"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="muertos-btn flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Nuevo Incidente
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="muertos-card">
        <div className="papel-picado"></div>
        <div className="relative p-4">
          <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-4 h-4 text-muertos-marigold" />
          <input
            type="text"
            placeholder="🔍 Buscar incidentes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="muertos-input pl-10"
          />
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="muertos-card w-full max-w-md mx-4">
            <div className="papel-picado"></div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>💀</span>
                <span>Crear Nuevo Incidente</span>
                <span>🌺</span>
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-muertos-marigold mb-1">Título</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="muertos-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muertos-marigold mb-1">Descripción</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="muertos-input"
                    rows={3}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-muertos-marigold mb-1">Prioridad</label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      className="muertos-input"
                    >
                      <option value="low">🌸 Baja</option>
                      <option value="medium">🌼 Media</option>
                      <option value="high">🔥 Alta</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muertos-marigold mb-1">Categoría</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="muertos-input"
                    >
                      <option value="General">General</option>
                      <option value="Hardware">Hardware</option>
                      <option value="Software">Software</option>
                      <option value="Network">Red</option>
                      <option value="Email">Correo</option>
                      <option value="Infrastructure">Infraestructura</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muertos-marigold mb-1">Asignado a</label>
                  <input
                    type="text"
                    value={formData.assignee}
                    onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                    className="muertos-input"
                    placeholder="Nombre del responsable"
                  />
                </div>
                <div className="flex gap-2 justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 border-2 border-muertos-purple text-muertos-purple rounded-lg hover:bg-muertos-purple hover:text-white transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="muertos-btn"
                  >
                    💀 Guardar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Incident List */}
      {loading ? (
        <div className="text-center py-8">
          <div className="text-4xl animate-bounce">💀</div>
          <p className="text-muertos-marigold mt-2">Cargando...</p>
        </div>
      ) : filteredIncidents.length === 0 ? (
        <div className="muertos-card">
          <div className="papel-picado"></div>
          <div className="p-8 text-center">
            <div className="text-6xl mb-4">🌺</div>
            <p className="text-muertos-cream">No se encontraron incidentes</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredIncidents.map((incident) => (
            <div key={incident.id} className="muertos-card hover:scale-[1.01] transition-transform">
              <div className="papel-picado"></div>
              <div className="flex items-center gap-4 p-4">
                <span className="text-2xl">{getStatusEmoji(incident.status)}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-muertos-turquoise font-mono">{incident.id}</span>
                    <span className={getPriorityBadge(incident.priority)}>
                      {incident.priority === 'high' ? '🔥' : incident.priority === 'medium' ? '🌼' : '🌸'} {incident.priority}
                    </span>
                  </div>
                  <h3 className="font-medium text-white">{incident.title}</h3>
                  <p className="text-sm text-muertos-cream/70 mt-1">
                    🏷️ {incident.category} • 👤 {incident.assignee || 'Sin asignar'}
                  </p>
                </div>
                <Link
                  to={`/incidents/${incident.id}`}
                  className="muertos-btn flex items-center gap-2 text-sm"
                >
                  <Eye className="w-4 h-4" />
                  Ver Detalle
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Decorative Footer */}
      <div className="text-center pt-4">
        <span className="text-2xl">🌺</span>
        <span className="text-2xl mx-2">💀</span>
        <span className="text-2xl">🌺</span>
      </div>
    </div>
  );
}
