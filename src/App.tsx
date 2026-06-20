import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ThailandSafetyGuide from './pages/ThailandSafetyGuide';
import ScoreButton from './components/ScoreButton';

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/safety/thailand" element={<ThailandSafetyGuide />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScoreButton />
    </>
  );
}
