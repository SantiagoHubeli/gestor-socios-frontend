
import React, { useState } from "react";
import apiClient from "@/api/apiClient";
import { useNavigate } from "react-router-dom";

import {
  Button,
  TextField,
  Box,
  Typography,
  Container,
  Alert,
  Paper, 
} from "@mui/material";

function GenerarDeportePage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await apiClient.post("/deportes", formData);
      setMessage(
        `Deporte ${response.data.nombre} creado con éxito (ID: ${response.data.id})`
      );
      setFormData({
        nombre: "",
        descripcion: "",
      });
      setTimeout(() => navigate("/deportes"), 2000);
    } catch (error) {
      console.error("Error al crear deporte:", error.response || error);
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

 
  return (
    
    <Container maxWidth="sm">
    
      <Typography variant="h4" component="h1" gutterBottom>
        Crear Nuevo Deporte
      </Typography>
      <Typography variant="body1" color="textSecondary" paragraph>
        Ingresa los datos del nuevo deporte para el club.
      </Typography>

      <Paper 
        elevation={3}
        sx={{ padding: 3, marginTop: 3 }} 
      >
       
        <Box component="form" onSubmit={handleSubmit} noValidate>
          
          
          <TextField
            label="Nombre del Deporte"
            variant="outlined"
            fullWidth
            required
            margin="normal"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            disabled={loading}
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
            onChange={handleChange}
            disabled={loading}
          />

          
          {message && (
            <Alert 
              severity={message.startsWith("Error") ? "error" : "success"}
              sx={{ marginY: 2 }} 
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
            disabled={loading}
            sx={{ marginTop: 2 }}
          >
            {loading ? "Guardando..." : "Registrar Deporte"}
          </Button>

        </Box>
      </Paper>
    </Container>
  );
}

export default GenerarDeportePage;