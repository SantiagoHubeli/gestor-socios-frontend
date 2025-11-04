import { useState, useEffect } from 'react';
import apiClient from '../api/apiClient.js'; 

/**
 * Hook personalizado para obtener datos de un endpoint específico de la API.
 * Asegura que 'data' siempre sea un array para evitar errores de .map is not a function.
 * * @param {string} endpoint - La ruta de la API (ej: '/categoria', '/estados').
 */
const useFetchData = (endpoint) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // Asegura que el estado de carga se reinicie en cada llamada
      setError(null);
      
      try {
        const response = await apiClient.get(endpoint);
       
        const resultData = response.data;
        setData(Array.isArray(resultData) ? resultData : []); 
        
      } catch (err) {
        console.error(`Error fetching data from ${endpoint}:`, err.message || err);
        setData([]); 
        setError(`Fallo al cargar datos de ${endpoint}.`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint]); 

  return { data, loading, error };
};

export default useFetchData;