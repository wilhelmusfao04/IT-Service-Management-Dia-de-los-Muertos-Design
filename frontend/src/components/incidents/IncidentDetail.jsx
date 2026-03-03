import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { incidentsApi } from '../../services/api';
import { ArrowLeft, Trash2 } from 'lucide-react';

export default function IncidentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchIncident();
  }, [id]);

  const fetchIncident = async () => {
    try {
      const response = await incidentsApi.getById(id);
      setIncident(response.data);
      setFormData(response.data);
    } catch (error) {
      console.error('Error fetching incident:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      await incidentsApi.update(id, formData);
      setIncident(formData);
      setEditing(false);
    } catch (error) {
      console.error('Error updating incident:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este incidente?')) {
      try {
        await incidentsApi.delete(id);
        navigate('/incidents');
      } catch (error) {
        console.error('Error deleting incident:', error);
      }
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-4xl animate-bounce">💀</div>
        <p className="text-muertos-marigold mt-2">Cargando...</p>
      </div>
    );
  }

  if (!incident) {
    return (
      <div className="muertos-card">
        <div className="papel-picado"></div>
        <div className="text-center py-12 p-6">
          <div className="text-6xl mb-4">🌺</div>
          <p className="text-muertos-cream">Incidente no encontrado</p>
          <button
            onClick={() => navigate('/incidents')}
            className="mt-4 text-muertos-turquoise hover:text-muertos-marigold transition-colors"
          >
            ← Volver a la lista de incidentes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/incidents')}
          className="p-2 text-muertos-cream hover:text-muertos-marigold hover:bg-muertos-purple/30 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">{getStatusEmoji(incident.status)}</span>
            <span className="glow-text">{incident.title}</span>
          </h1>
          <p className="text-muertos-turquoise font-mono">{incident.id}</p>
        </div>
        <button
          onClick={handleDelete}
          className="px-4 py-2 border-2 border-muertos-red text-muertos-red rounded-lg hover:bg-muertos-red hover:text-white transition-colors flex items-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Eliminar
        </button>
      </div>

      {/* Main Card */}
      <div className="muertos-card">
        <div className="papel-picado"></div>
        <div className="p-6">
          {editing ? (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                <span>✏️</span> Editar Incidente <span>🌺</span>
              </h2>
              <div>
                <label className="block text-sm font-medium text-muertos-marigold mb-1">Estado</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="muertos-input"
                >
                  <option value="open">💀 Abierto</option>
                  <option value="in-progress">🔥 En Progreso</option>
                  <option value="resolved">✅ Resuelto</option>
                </select>
              </div>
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
                <label className="block text-sm font-medium text-muertos-marigold mb-1">Descripción</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="muertos-input"
                  rows={4}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muertos-marigold mb-1">Asignado a</label>
                <input
                  type="text"
                  value={formData.assignee || ''}
                  onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                  className="muertos-input"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={handleUpdate}
                  className="muertos-btn"
                >
                  💀 Guardar
                </button>
                <button
                  onClick={() => {
                    setFormData(incident);
                    setEditing(false);
                  }}
                  className="px-4 py-2 border-2 border-muertos-purple text-muertos-purple rounded-lg hover:bg-muertos-purple hover:text-white transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Status & Priority */}
              <div className="flex items-center gap-4">
                <span className="text-3xl">{getStatusEmoji(incident.status)}</span>
                <span className="text-lg font-medium text-white capitalize">{incident.status.replace('-', ' ')}</span>
                <span className={getPriorityBadge(incident.priority)}>
                  {incident.priority === 'high' ? '🔥' : incident.priority === 'medium' ? '🌼' : '🌸'} {incident.priority}
                </span>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-muertos-dark-purple/50 rounded-lg border border-muertos-purple/30">
                  <p className="text-sm text-muertos-marigold">🏷️ Categoría</p>
                  <p className="font-medium text-white">{incident.category}</p>
                </div>
                <div className="p-4 bg-muertos-dark-purple/50 rounded-lg border border-muertos-purple/30">
                  <p className="text-sm text-muertos-marigold">👤 Asignado a</p>
                  <p className="font-medium text-white">{incident.assignee || 'Sin asignar'}</p>
                </div>
                <div className="p-4 bg-muertos-dark-purple/50 rounded-lg border border-muertos-purple/30">
                  <p className="text-sm text-muertos-marigold">📅 Creado</p>
                  <p className="font-medium text-white">{new Date(incident.createdAt).toLocaleString('es-MX')}</p>
                </div>
                <div className="p-4 bg-muertos-dark-purple/50 rounded-lg border border-muertos-purple/30">
                  <p className="text-sm text-muertos-marigold">🔄 Actualizado</p>
                  <p className="font-medium text-white">{new Date(incident.updatedAt).toLocaleString('es-MX')}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-sm text-muertos-marigold mb-2">📝 Descripción</p>
                <p className="text-muertos-cream bg-muertos-dark-purple/50 p-4 rounded-lg border border-muertos-purple/30">
                  {incident.description}
                </p>
              </div>

              <button
                onClick={() => setEditing(true)}
                className="muertos-btn"
              >
                ✏️ Editar Incidente
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Decorative Footer */}
      <div className="text-center pt-4">
        <span className="text-2xl">🌺</span>
        <span className="text-2xl mx-2">💀</span>
        <span className="text-2xl">🌺</span>
      </div>
    </div>
  );
}
