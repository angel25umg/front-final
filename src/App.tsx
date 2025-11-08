// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage'; 
import { DashboardLayout } from './layout/DashboardLayout';
import { ClientePage } from   './pages/ClientePage';
import { SeriePage } from './pages/SeriePage';




function App() {
  return (
    // CORRECCIÓN: BrowserRouter DEBE envolver a AuthProvider
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          {/* Rutas Protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<DashboardLayout />}>
           
             
              
              <Route path="clientes" element={<ClientePage />} />
              <Route path="series" element={<SeriePage />} />
              
            </Route>
          </Route>
          
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;