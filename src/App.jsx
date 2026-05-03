import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MenuPage from './pages/MenuPage';
import KitchenPage from './pages/KitchenPage';
import AdminPage from './pages/AdminPage';
import QrPage from './pages/QrPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/qr" replace />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/kitchen" element={<KitchenPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/qr" element={<QrPage />} />
      </Routes>
    </Router>
  );
}

export default App;
