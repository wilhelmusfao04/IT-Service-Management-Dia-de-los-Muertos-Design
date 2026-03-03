# ITSM Dashboard

Sistem IT Service Management (ITSM) sederhana untuk mengelola incident dan problem IT.

## Fitur

- **Dashboard** - Ringkasan status incident dan problem
- **Incident Management** - Kelola incident IT (CRUD)
- **Problem Management** - Kelola problem dan root cause analysis

## Teknologi

### Backend
- Node.js + Express
- In-memory database (data disimpan di memory)

### Frontend
- React 18
- React Router DOM
- TailwindCSS
- Lucide React Icons
- Axios

## Cara Menjalankan

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### 2. Jalankan Server

```bash
# Terminal 1 - Backend (port 3001)
cd backend
npm run dev

# Terminal 2 - Frontend (port 3000)
cd frontend
npm start
```

### 3. Akses Aplikasi

Buka browser dan akses: `http://localhost:3000`

Login dengan username dan password apapun (simulated auth untuk demo).

## API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | /api/auth/login | Login |
| GET | /api/incidents | List semua incident |
| GET | /api/incidents/:id | Detail incident |
| POST | /api/incidents | Buat incident baru |
| PUT | /api/incidents/:id | Update incident |
| DELETE | /api/incidents/:id | Hapus incident |
| GET | /api/problems | List semua problem |
| GET | /api/problems/:id | Detail problem |
| POST | /api/problems | Buat problem baru |
| PUT | /api/problems/:id | Update problem |
| DELETE | /api/problems/:id | Hapus problem |
| GET | /api/stats | Statistik dashboard |
| GET | /api/health | Health check |

## Struktur Folder

```
IT_ITSM/
├── backend/
│   ├── server.js        # Server Express & semua routes
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Komponen React
│   │   ├── contexts/    # Auth context
│   │   ├── services/    # API service
│   │   ├── App.jsx
│   │   └── index.jsx
│   └── package.json
└── README.md
```

## Catatan

- Data disimpan di memory, akan hilang saat server restart
- Untuk production, gunakan database seperti MongoDB atau PostgreSQL
- Authentication bersifat mock/simulated untuk demo
