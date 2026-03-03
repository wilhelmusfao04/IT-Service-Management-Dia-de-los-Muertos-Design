import React, { useState, useEffect } from 'react';
import { problemsApi } from '../../services/api';
import { Plus, Search, RefreshCw, Trash2 } from 'lucide-react';

export default function ProblemList() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'General',
    rootCause: ''
  });

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    setLoading(true);
    try {
      const response = await problemsApi.getAll();
      setProblems(response.data);
    } catch (error) {
      console.error('Error fetching problems:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await problemsApi.create({ ...formData, status: 'investigating' });
      setShowForm(false);
      setFormData({ title: '', description: '', priority: 'medium', category: 'General', rootCause: '' });
      fetchProblems();
    } catch (error) {
      console.error('Error creating problem:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este problema?')) {
      try {
        await problemsApi.delete(id);
        fetchProblems();
      } catch (error) {
        console.error('Error deleting problem:', error);
      }
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await problemsApi.update(id, { status: newStatus });
      fetchProblems();
    } catch (error) {
      console.error('Error updating problem:', error);
    }
  };

  const getStatusEmoji = (status) => {
    switch (status) {
      case 'resolved': return '✅';
      case 'identified': return '🔍';
      default: return '🔮';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'resolved': return 'px-2 py-0.5 rounded text-xs font-medium bg-green-500/20 text-green-300 border border-green-500/30';
      case 'identified': return 'px-2 py-0.5 rounded text-xs font-medium bg-muertos-turquoise/20 text-muertos-turquoise border border-muertos-turquoise/30';
      default: return 'px-2 py-0.5 rounded text-xs font-medium bg-muertos-marigold/20 text-muertos-marigold border border-muertos-marigold/30';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high': return 'muertos-badge-high';
      case 'medium': return 'muertos-badge-medium';
      default: return 'muertos-badge-low';
    }
  };

  const filteredProblems = problems.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="text-3xl">🔮</span>
            <span className="glow-text">Los Problemas</span>
            <span className="text-3xl">🌺</span>
          </h1>
          <p className="text-muertos-marigold">Gestión de problemas y análisis de causa raíz</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchProblems}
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
            Nuevo Problema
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
            placeholder="🔍 Buscar problemas..."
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
                <span>🔮</span>
                <span>Crear Nuevo Problema</span>
                <span>💀</span>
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
                      <option value="Application">Aplicación</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muertos-marigold mb-1">Causa Raíz (opcional)</label>
                  <textarea
                    value={formData.rootCause}
                    onChange={(e) => setFormData({ ...formData, rootCause: e.target.value })}
                    className="muertos-input"
                    rows={2}
                    placeholder="Análisis de la causa raíz..."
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

      {/* Problem List */}
      {loading ? (
        <div className="text-center py-8">
          <div className="text-4xl animate-bounce">🔮</div>
          <p className="text-muertos-marigold mt-2">Cargando...</p>
        </div>
      ) : filteredProblems.length === 0 ? (
        <div className="muertos-card">
          <div className="papel-picado"></div>
          <div className="p-8 text-center">
            <div className="text-6xl mb-4">🌺</div>
            <p className="text-muertos-cream">No se encontraron problemas</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProblems.map((problem) => (
            <div key={problem.id} className="muertos-card hover:scale-[1.01] transition-transform">
              <div className="papel-picado"></div>
              <div className="p-4">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">{getStatusEmoji(problem.status)}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm text-muertos-turquoise font-mono">{problem.id}</span>
                      <span className={getStatusBadge(problem.status)}>
                        {problem.status === 'resolved' ? '✅ Resuelto' : problem.status === 'identified' ? '🔍 Identificado' : '🔮 Investigando'}
                      </span>
                      <span className={getPriorityBadge(problem.priority)}>
                        {problem.priority === 'high' ? '🔥' : problem.priority === 'medium' ? '🌼' : '🌸'} {problem.priority}
                      </span>
                    </div>
                    <h3 className="font-medium text-white">{problem.title}</h3>
                    <p className="text-sm text-muertos-cream/70 mt-1">{problem.description}</p>
                    
                    {problem.rootCause && (
                      <div className="mt-3 p-3 bg-muertos-teal/20 rounded-lg border border-muertos-teal/30">
                        <p className="text-sm font-medium text-muertos-turquoise">🔍 Causa Raíz:</p>
                        <p className="text-sm text-muertos-cream">{problem.rootCause}</p>
                      </div>
                    )}
                    
                    <div className="mt-3 flex items-center gap-2">
                      <select
                        value={problem.status}
                        onChange={(e) => handleStatusUpdate(problem.id, e.target.value)}
                        className="muertos-input text-sm py-1"
                      >
                        <option value="investigating">🔮 Investigando</option>
                        <option value="identified">🔍 Causa Identificada</option>
                        <option value="resolved">✅ Resuelto</option>
                      </select>
                      <button
                        onClick={() => handleDelete(problem.id)}
                        className="p-2 text-muertos-red hover:bg-muertos-red/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <span className="text-xs text-muertos-cream/50">
                    📅 {new Date(problem.createdAt).toLocaleDateString('es-MX')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Decorative Footer */}
      <div className="text-center pt-4">
        <span className="text-2xl">🌺</span>
        <span className="text-2xl mx-2">🔮</span>
        <span className="text-2xl">🌺</span>
      </div>
    </div>
  );
}
