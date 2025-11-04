import React from 'react';
import { Outlet } from 'react-router-dom';
import NavbarSuperior from './NavbarSuperior';
import { Box, Container } from '@mui/material';
import Footer from './Footer';

function AppLayout() {
  return (
    
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* Barra de navegación de MUI */}
      <NavbarSuperior /> 

      {/* 2. El área de contenido principal */}
      <Box
        component="main" 
        sx={{
          flexGrow: 1,
          bgcolor: '#f4f7f6', 
          padding: 3, 
        }}
      >
        {/* Outlet renderiza páginas (Deportes, Socios, etc.) */}
        <Outlet />
      </Box>
<Footer />
    </Box>
  );
}

export default AppLayout;