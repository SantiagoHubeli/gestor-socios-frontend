import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import './NavbarSuperior.css'; 

// Menús de Sidebar 
const sociosMenuItems = [
  { name: 'Ver Socios', path: '/socios/ver' },
  { name: 'Generar Socios', path: '/socios/generar' },
  
];

const deportesMenuItems = [
  { name: 'Ver Deportes', path: '/deportes' },
  { name: 'Crear Deporte', path: '/deportes/crear' },
];

function NavbarSuperior() {
  const location = useLocation();

  

  // Lógica ahora define qué pestaña está activa 
  const isSociosActive = location.pathname.startsWith('/socios');
  const isDeportesActive = location.pathname.startsWith('/deportes');

  return (
    <nav className="navbar-superior">
      <div className="nav-links">

        {/* Dropdown de SOCIOS  */}
        <div className="nav-item-dropdown">
         
          <Link 
            to="/socios/ver" 
            className={`nav-item ${isSociosActive ? "nav-active" : ""}`}
          >
            SOCIOS
          </Link>
          
          {/* El Menú Desplegable */}
          <div className="dropdown-menu">
            {sociosMenuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => 
                  isActive ? "dropdown-item dropdown-active" : "dropdown-item"
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/*Dropdown de DEPORTES */}
        <div className="nav-item-dropdown">
          {/* El Título/Cabecera */}
          <Link 
            to="/deportes" 
            className={`nav-item ${isDeportesActive ? "nav-active" : ""}`}
          >
            DEPORTES
          </Link>

          {/* El Menú Desplegable */}
          <div className="dropdown-menu">
            {deportesMenuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/deportes'}
                className={({ isActive }) => 
                  isActive ? "dropdown-item dropdown-active" : "dropdown-item"
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
        
      </div>

    </nav>
  );
}

export default NavbarSuperior;