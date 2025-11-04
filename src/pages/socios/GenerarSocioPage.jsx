import React, { useState } from "react";
import apiClient from "@/api/apiClient";
import { useNavigate } from "react-router-dom";
import useFetchData from "@/hooks/useFetchData";

import {
  Container,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";

function GenerarSocioPage() {
  const navigate = useNavigate();

  //Lógica de Fetch
  const {
    data: categorias,
    loading: loadingCategorias,
    error: errorCategorias,
  } = useFetchData("/categorias");

  
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    direccion: "",
    nroTelefono: "",
    id_categoria: "",
    id_estado: 1,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await apiClient.post("/socios", formData);
      setMessage(
        `Socio ${response.data.nombre} creado con éxito (ID: ${response.data.id})`
      );
      setFormData({
        nombre: "",
        apellido: "",
        email: "",
        direccion: "",
        nroTelefono: "",
        id_categoria: "",
        id_estado: 1,
      });
      setTimeout(() => navigate("/socios/ver"), 2000);
    } catch (error) {
      console.error("Error al generar socio:", error.response || error);
      const backendMessage =
        error.response?.data?.message || "Fallo en la conexión al servidor.";
      setMessage(
        `Error: ${
          Array.isArray(backendMessage)
            ? backendMessage.join(", ")
            : backendMessage
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  
  const renderCategoriaSelect = () => {
    if (loadingCategorias) {
      return (
        <Box sx={{ display: "flex", justifyContent: "center", my: 2 }}>
          <CircularProgress />
        </Box>
      );
    }
    if (errorCategorias) {
      return (
        <Alert severity="error" sx={{ my: 2 }}>
          Error al cargar categorías: {errorCategorias}
        </Alert>
      );
    }
    if (!Array.isArray(categorias) || categorias.length === 0) {
      return (
        <Alert severity="warning" sx={{ my: 2 }}>
          No se encontraron categorías.
        </Alert>
      );
    }

    return (
      <FormControl fullWidth required margin="normal">
        <InputLabel id="categoria-select-label">Categoría</InputLabel>
        <Select
          labelId="categoria-select-label"
          id="id_categoria"
          name="id_categoria"
          value={formData.id_categoria}
          label="Categoría"
          onChange={handleChange}
        >
          <MenuItem value="" disabled>
            Selecciona una categoría
          </MenuItem>
          {categorias.map((cat) => (
            <MenuItem key={cat.id} value={cat.id}>
              {cat.nombre}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  };

  
  return (
    <Container maxWidth="md">
      <Typography variant="h4" component="h1" gutterBottom>
       Generar Nuevo Socio
      </Typography>
      <Typography variant="body1" color="textSecondary" paragraph>
        Ingresa los datos del nuevo miembro del club.
      </Typography>

      
      <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          
          <Grid container spacing={2}>
            
            <Grid item xs={12} sm={6}>
              <TextField
                name="nombre"
                label="Nombre"
                value={formData.nombre}
                onChange={handleChange}
                fullWidth
                required
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                name="apellido"
                label="Apellido"
                value={formData.apellido}
                onChange={handleChange}
                fullWidth
                required
                disabled={loading}
              />
            </Grid>

            
            <Grid item xs={12}>
              <TextField
                name="email"
                label="Email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                fullWidth
                required
                disabled={loading}
              />
            </Grid>

            
            <Grid item xs={12} sm={8}>
              <TextField
                name="direccion"
                label="Dirección"
                value={formData.direccion}
                onChange={handleChange}
                fullWidth
                required
                disabled={loading}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                name="nroTelefono"
                label="Teléfono"
                value={formData.nroTelefono}
                onChange={handleChange}
                fullWidth
                required
                disabled={loading}
              />
            </Grid>
          </Grid>
          
          
          {renderCategoriaSelect()}

          
          {message && (
            <Alert
              severity={message.startsWith("Error") ? "error" : "success"}
              sx={{ my: 2 }} 
            >
              {message}
            </Alert>
          )}

          
          <Button
            type="submit"
            variant="contained"
            color="success"
            size="large"
            fullWidth
            disabled={loading || loadingCategorias}
            sx={{ mt: 2 }}
          >
            {loading ? "Guardando..." : "Registrar Socio"}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default GenerarSocioPage;