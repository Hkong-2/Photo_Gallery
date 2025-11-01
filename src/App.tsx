// src/App.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import PhotoListPage from './pages/PhotoListPage';
import PhotoDetailPage from './pages/PhotoDetailPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Picsum Photo Gallery</h1>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/photos" replace />} />
          <Route path="/photos" element={<PhotoListPage />} />
          <Route path="/photos/:id" element={<PhotoDetailPage />} /> {/*  */}
        </Routes>
      </main>
    </div>
  );
}

export default App;