/**
 * ITSM Dashboard - Backend Server (Simplified)
 * IT Service Management Dashboard
 */

const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// =================== 
// In-Memory Database
// ===================
let incidents = [
  {
    id: 'INC-001',
    title: 'Server tidak bisa diakses',
    description: 'Server produksi mengalami downtime',
    priority: 'high',
    status: 'open',
    category: 'Infrastructure',
    assignee: 'Admin IT',
    createdAt: new Date('2026-03-01').toISOString(),
    updatedAt: new Date('2026-03-01').toISOString()
  },
  {
    id: 'INC-002',
    title: 'Email tidak terkirim',
    description: 'User tidak bisa mengirim email ke external',
    priority: 'medium',
    status: 'in-progress',
    category: 'Email',
    assignee: 'Support IT',
    createdAt: new Date('2026-03-02').toISOString(),
    updatedAt: new Date('2026-03-02').toISOString()
  },
  {
    id: 'INC-003',
    title: 'Printer error',
    description: 'Printer lantai 2 tidak bisa print',
    priority: 'low',
    status: 'resolved',
    category: 'Hardware',
    assignee: 'Teknisi',
    createdAt: new Date('2026-02-28').toISOString(),
    updatedAt: new Date('2026-03-01').toISOString()
  }
];

let problems = [
  {
    id: 'PRB-001',
    title: 'Network latency tinggi',
    description: 'Jaringan sering lambat di jam sibuk',
    priority: 'high',
    status: 'investigating',
    category: 'Network',
    rootCause: 'Bandwidth tidak mencukupi',
    relatedIncidents: ['INC-001'],
    createdAt: new Date('2026-02-25').toISOString(),
    updatedAt: new Date('2026-03-01').toISOString()
  },
  {
    id: 'PRB-002',
    title: 'Aplikasi sering crash',
    description: 'Aplikasi internal crash setiap hari',
    priority: 'medium',
    status: 'identified',
    category: 'Application',
    rootCause: 'Memory leak pada modul reporting',
    relatedIncidents: [],
    createdAt: new Date('2026-02-20').toISOString(),
    updatedAt: new Date('2026-02-28').toISOString()
  }
];

// ===================
// Auth Routes (Simplified)
// ===================
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  // Simple mock authentication
  if (username && password) {
    res.json({
      success: true,
      user: {
        id: '1',
        username: username,
        name: username,
        role: 'admin'
      },
      token: 'mock-token-' + Date.now()
    });
  } else {
    res.status(401).json({ error: 'Username dan password harus diisi' });
  }
});

app.get('/api/auth/me', (req, res) => {
  res.json({
    id: '1',
    username: 'admin',
    name: 'Administrator',
    role: 'admin'
  });
});

// ===================
// Incident Routes
// ===================
app.get('/api/incidents', (req, res) => {
  res.json(incidents);
});

app.get('/api/incidents/:id', (req, res) => {
  const incident = incidents.find(i => i.id === req.params.id);
  if (incident) {
    res.json(incident);
  } else {
    res.status(404).json({ error: 'Incident tidak ditemukan' });
  }
});

app.post('/api/incidents', (req, res) => {
  const newIncident = {
    id: 'INC-' + String(incidents.length + 1).padStart(3, '0'),
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  incidents.push(newIncident);
  res.status(201).json(newIncident);
});

app.put('/api/incidents/:id', (req, res) => {
  const index = incidents.findIndex(i => i.id === req.params.id);
  if (index !== -1) {
    incidents[index] = {
      ...incidents[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    res.json(incidents[index]);
  } else {
    res.status(404).json({ error: 'Incident tidak ditemukan' });
  }
});

app.delete('/api/incidents/:id', (req, res) => {
  const index = incidents.findIndex(i => i.id === req.params.id);
  if (index !== -1) {
    incidents.splice(index, 1);
    res.json({ message: 'Incident berhasil dihapus' });
  } else {
    res.status(404).json({ error: 'Incident tidak ditemukan' });
  }
});

// ===================
// Problem Routes
// ===================
app.get('/api/problems', (req, res) => {
  res.json(problems);
});

app.get('/api/problems/:id', (req, res) => {
  const problem = problems.find(p => p.id === req.params.id);
  if (problem) {
    res.json(problem);
  } else {
    res.status(404).json({ error: 'Problem tidak ditemukan' });
  }
});

app.post('/api/problems', (req, res) => {
  const newProblem = {
    id: 'PRB-' + String(problems.length + 1).padStart(3, '0'),
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  problems.push(newProblem);
  res.status(201).json(newProblem);
});

app.put('/api/problems/:id', (req, res) => {
  const index = problems.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    problems[index] = {
      ...problems[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    res.json(problems[index]);
  } else {
    res.status(404).json({ error: 'Problem tidak ditemukan' });
  }
});

app.delete('/api/problems/:id', (req, res) => {
  const index = problems.findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    problems.splice(index, 1);
    res.json({ message: 'Problem berhasil dihapus' });
  } else {
    res.status(404).json({ error: 'Problem tidak ditemukan' });
  }
});

// ===================
// Dashboard Stats
// ===================
app.get('/api/stats', (req, res) => {
  const stats = {
    incidents: {
      total: incidents.length,
      open: incidents.filter(i => i.status === 'open').length,
      inProgress: incidents.filter(i => i.status === 'in-progress').length,
      resolved: incidents.filter(i => i.status === 'resolved').length
    },
    problems: {
      total: problems.length,
      investigating: problems.filter(p => p.status === 'investigating').length,
      identified: problems.filter(p => p.status === 'identified').length,
      resolved: problems.filter(p => p.status === 'resolved').length
    }
  };
  res.json(stats);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'ITSM Dashboard API',
    version: '2.0.0'
  });
});

// API documentation
app.get('/api', (req, res) => {
  res.json({
    name: 'ITSM Dashboard API',
    version: '2.0.0',
    description: 'IT Service Management Dashboard - Simplified',
    endpoints: {
      auth: '/api/auth - Login',
      incidents: '/api/incidents - Manajemen Incident',
      problems: '/api/problems - Manajemen Problem',
      stats: '/api/stats - Statistik Dashboard'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Endpoint ${req.method} ${req.path} tidak ditemukan`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════════╗
  ║                                            ║
  ║   🖥️  ITSM Dashboard API Server            ║
  ║                                            ║
  ║   Server: http://localhost:${PORT}          ║
  ║   Version: 2.0.0 (Simplified)              ║
  ║                                            ║
  ╚════════════════════════════════════════════╝
  `);
});

module.exports = app;
