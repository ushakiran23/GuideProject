import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Risk from './pages/Risk';
import Policy from './pages/Policy';
import Claims from './pages/Claims';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/risk" element={<Risk />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/claims" element={<Claims />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
