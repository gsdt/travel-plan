import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Trips from './pages/Trips';
import TripDetail from './pages/TripDetail';
import TripMap from './pages/TripMap';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/trips" element={<Trips />} />
      <Route path="/trips/:id" element={<TripDetail />} />
      <Route path="/trips/:id/map" element={<TripMap />} />
    </Routes>
  );
}
