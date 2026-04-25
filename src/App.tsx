import { Routes, Route, Navigate } from 'react-router-dom';
import EditorPage from './pages/EditorPage';
import LibraryPage from './pages/LibraryPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<EditorPage />} />
      <Route path="/editor/:id" element={<EditorPage />} />
      <Route path="/library" element={<LibraryPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
