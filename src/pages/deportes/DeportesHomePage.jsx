import React, { useState, useEffect } from "react";
import apiClient from "@/api/apiClient";

import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Modal,
  Box,
  TextField,
  CircularProgress, 
  Alert,
  Stack, 
  Snackbar,
} from "@mui/material";

// Estilos para el Modal 

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4, // padding
  borderRadius: 2,
};

function DeportesHomePage() {
 
  const [deportes, setDeportes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    nombre: "",
    descripcion: "",
  });
  
  // Estado para el mensaje de éxito
  const [successMessage, setSuccessMessage] = useState(null);

  const columns = ["ID", "Nombre", "Descripción", "Acciones"];

  const fetchDeportes = async () => {
    setLoading(true);
    try {
      const deportesRes = await apiClient.get("/deportes");
      setDeportes(deportesRes.data);
      setError(null);
    } catch (err) {
      console.error("Error al obtener deportes:", err);
      setError(
        "No se pudo cargar la información. Verifica que el backend esté corriendo."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeportes();
  }, []);

  const handleAbrirModalEditar = (deporte) => {
    setFormData({
      id: deporte.id,
      nombre: deporte.nombre,
      descripcion: deporte.descripcion,
    });
    setIsModalOpen(true);
  };

  const handleCerrarModal = () => {
    setIsModalOpen(false);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const datosParaEnviar = {
      nombre: formData.nombre,
      descripcion: formData.descripcion,
    };

    try {
      await apiClient.patch(`/deportes/${formData.id}`, datosParaEnviar);
      setSuccessMessage("Deporte actualizado con éxito");
      handleCerrarModal();
      fetchDeportes();
    } catch (err) {
      
      console.error("Error al actualizar deporte:", err.response?.data);
      const message = err.response?.data?.message || "Ocurrió un error";
      alert(`Error: ${Array.isArray(message) ? message.join(", ") : message}`);
    }
  };

  // 5. Lógica de renderizado
  const renderContent = () => {
    // Caso 1: Cargando
    if (loading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', padding: 5 }}>
          <CircularProgress />
        </Box>
      );
    }

    // Caso 2: Error
    if (error) {
      return (
        <Alert severity="error" sx={{ marginY: 2 }}>
          {error}
        </Alert>
      );
    }

    // Caso 3: No hay datos
    if (!deportes || deportes.length === 0) {
      return (
        <Typography variant="body1" sx={{ padding: 3, textAlign: 'center' }}>
          No hay deportes registrados.
        </Typography>
      );
    }

    // Caso 4: Mostrar la tabla
    return (
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col} sx={{ fontWeight: 'bold' }}>
                  {col}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {deportes.map((deporte) => (
              <TableRow key={deporte.id}>
                <TableCell>{deporte.id}</TableCell>
                <TableCell>{deporte.nombre}</TableCell>
                <TableCell>{deporte.descripcion}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color="primary" 
                    onClick={() => handleAbrirModalEditar(deporte)}
                  >
                    Editar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };

  // --- 6. El JSX refactorizado ---
  return (
    <Container maxWidth="lg"> 
      <Typography variant="h4" component="h1" gutterBottom>
      Listado y Gestión de Deportes
      </Typography>
      <Typography variant="body1" color="textSecondary" paragraph>
        Edita los deportes existentes en el club.
      </Typography>

      
      <Paper elevation={3} sx={{ marginTop: 3, overflow: 'hidden' }}>
        {renderContent()}
      </Paper>

      {/*El Modal de Edición*/}
      <Modal
        open={isModalOpen}
        onClose={handleCerrarModal}
      >
        <Box sx={modalStyle}>
          <Typography variant="h5" component="h2" gutterBottom>
            Editar Deporte
          </Typography>
          
          <Box component="form" onSubmit={handleFormSubmit} noValidate>
            <TextField
              label="Nombre del Deporte"
              variant="outlined"
              fullWidth
              required
              margin="normal"
              name="nombre"
              value={formData.nombre}
              onChange={handleFormChange}
            />
            <TextField
              label="Descripción"
              variant="outlined"
              fullWidth
              multiline
              rows={4}
              margin="normal"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleFormChange}
            />
            
            {/* 'Stack' agrupa los botones */}
            <Stack direction="row" spacing={2} sx={{ marginTop: 3 }}>
              <Button 
                type="submit" 
                variant="contained" 
                color="primary" 
              >
                Guardar Cambios
              </Button>
              <Button 
                variant="outlined" 
                color="secondary" 
                onClick={handleCerrarModal}
              >
                Cancelar
              </Button>
            </Stack>
          </Box>
        </Box>
      </Modal>

      
      <Snackbar
        open={!!successMessage}
        autoHideDuration={6000}
        onClose={() => setSuccessMessage(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSuccessMessage(null)} severity="success" sx={{ width: '100%' }}>
          {successMessage}
        </Alert>
      </Snackbar>

    </Container>
  );
}

export default DeportesHomePage;