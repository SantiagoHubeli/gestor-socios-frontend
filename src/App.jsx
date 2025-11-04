import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import HomePage from './pages/HomePage';
import VerSocioPage from './pages/socios/VerSocioPage';
import GenerarSocioPage from './pages/socios/GenerarSocioPage';
import DeportesHomePage from './pages/deportes/DeportesHomePage';
//import CategoriaPage from './pages/categorias/CategoriaPage';
import GenerarDeportePage from './pages/deportes/GenerarDeportePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/*AppLayout como la plantilla para todas las rutas internas */}
        <Route path="/" element={<AppLayout />}>
          
          {/* Ruta base: redirige al módulo principal*/}
          <Route index element={<Navigate to="/socios/ver" replace />} />
          
          {/* MÓDULO SOCIOS */}
          <Route path="socios/ver" element={<VerSocioPage />} />
          <Route path="socios/generar" element={<GenerarSocioPage />} />
          {/* <Route path="socios/historial" element={<div>Historial Socios (TODO)</div>} />  */}
          
          {/* MÓDULO DEPORTES */}
          <Route path="deportes" element={<DeportesHomePage />} />

          <Route path="/deportes/crear" element={<GenerarDeportePage />} />

          {/* <Route path="categorias" element={<CategoriaPage />} /> */}

          {/* Ruta 404 */}
          <Route path="*" element={<h1>404 - Página no encontrada</h1>} />

        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;