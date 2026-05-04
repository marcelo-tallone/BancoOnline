import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './lib/AuthContext';
import RequireAuth from './components/RequireAuth';
import LoginPage from './pages/LoginPage';
import ClientesPage from './pages/ClientesPage';
import ClienteCuentasPage from './pages/ClienteCuentasPage';
import TransferenciasPage from './pages/TransferenciasPage';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/clientes" replace />} />
          <Route path="/clientes" element={<RequireAuth><ClientesPage /></RequireAuth>} />
          <Route path="/clientes/:id/cuentas" element={<RequireAuth><ClienteCuentasPage /></RequireAuth>} />
          <Route path="/transferencias" element={<RequireAuth><TransferenciasPage /></RequireAuth>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
