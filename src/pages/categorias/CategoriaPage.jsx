import React from 'react';
import CategoryCreator from '@/components/CategoryCreator';
import useFetchData from '@/hooks/useFetchData';

function CategoriaPage() {
    const { data: categorias, loading, error, fetchData: refreshData } = useFetchData('/categorias');
    
    // Función que se llama después de crear una categoría para refrescar la lista
    const handleCategoryCreated = () => {
        // Llama a fetchData para recargar la data
        console.log("Categoría creada. Refrescando lista de categorías...");
        refreshData(); 
    };

    return (
        <div className="page-content">
            <h1>Gestión de Categorías de Socios</h1>
            <p>Utiliza esta sección para crear las categorías (ej: 'Juvenil', 'Activo') que se usarán en el formulario de alta.</p>

            {/* Formulario de Creación */}
            <CategoryCreator onCategoryCreated={handleCategoryCreated} />

            {/* Listado de Categorías Existentes */}
            <div style={{ marginTop: '40px' }}>
                <h2>Categorías Registradas</h2>
                {loading ? (
                    <p>Cargando lista...</p>
                ) : error ? (
                    <p className="error-message">Error al cargar categorías: {error}</p>
                ) : (
                    
                    Array.isArray(categorias) && categorias.length > 0 ? (
                        <ul className="category-list">
                            {categorias.map(cat => (
                                
                                <li key={cat.id}>
                                    <strong>ID {cat.id}:</strong> {cat.nombre}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No hay categorías registradas aún.</p>
                    )
                )}
            </div>
        </div>
    );
}

export default CategoriaPage;
