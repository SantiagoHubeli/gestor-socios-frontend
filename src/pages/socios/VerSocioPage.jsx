
import React, { useState, useEffect } from "react";
import apiClient from "@/api/apiClient";
import { format } from 'date-fns';

import {
  Container,
  Typography,
  Paper,
  Box,
  Tabs,
  Tab,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Snackbar,
  Stack,
} from "@mui/material";

function VerSocioPage() {

  const [socios, setSocios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [vistaActual, setVistaActual] = useState("activos"); 
  const [searchTerm, setSearchTerm] = useState("");
  const [categoriasList, setCategoriasList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    nombre: "",
    apellido: "",
    email: "",
    direccion: "",
    nroTelefono: "",
    id_categoria: "",
  });

  
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  
  const columns = [
    "N° de Socio", "Nombre", "Apellido", "E-mail", "Dirección", 
    "Fecha de alta", "Teléfono", "Fecha de baja", "Motivo baja", "Categoría", "Acciones",
  ];

  //Lógica de Fetch
  const fetchSocios = async (keyword = "") => {
    setLoading(true);
    try {
      const params = {};
      if (keyword) params.keyword = keyword;
      
      const [sociosRes, categoriasRes] = await Promise.all([
        apiClient.get("/socios", { params }),
        apiClient.get("/categorias"),
      ]);
      setSocios(sociosRes.data);
      setCategoriasList(categoriasRes.data);
      setError(null);
    } catch (err) {
      console.error("Error al obtener datos:", err);
      setError("No se pudo cargar la información. Verifica que el backend esté corriendo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSocios();
  }, []);

  // Handlers 
  const handleAbrirModalEditar = (socio) => {
    setFormData({
      id: socio.id,
      nombre: socio.nombre,
      apellido: socio.apellido,
      email: socio.email,
      direccion: socio.direccion,
      nroTelefono: socio.nroTelefono,
      id_categoria: socio.categoria?.id || "",
    });
    setIsModalOpen(true);
  };
  const handleCerrarModal = () => setIsModalOpen(false);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const { id, ...datosParaEnviar } = formData;
    
    // Limpieza de datos 
    datosParaEnviar.id_categoria = datosParaEnviar.id_categoria 
      ? parseInt(datosParaEnviar.id_categoria, 10) 
      : undefined;
    datosParaEnviar.nroTelefono = datosParaEnviar.nroTelefono || undefined;

    try {
      await apiClient.patch(`/socios/${id}`, datosParaEnviar);
      setSuccessMessage("Socio actualizado con éxito"); 
      handleCerrarModal();
      fetchSocios(searchTerm);
    } catch (err) {
      const msg = err.response?.data?.message || "Error al actualizar el socio.";
      setErrorMessage(Array.isArray(msg) ? msg.join(", ") : msg);
    }
  };

  const handleChangeEstado = async (socio, nuevoEstadoId) => {
    const ID_ESTADO_INACTIVO = 2;
    const body = {
      id_nuevo_estado: nuevoEstadoId,
      motivo: nuevoEstadoId === ID_ESTADO_INACTIVO ? "Falta de pago" : null,
    };
    
    
    if (!window.confirm(`¿Está seguro que desea cambiar el estado del socio ${socio.nombre}?`)) {
      return;
    }

    try {
      await apiClient.patch(`/socios/${socio.id}/estado`, body);
      setSuccessMessage("Estado del socio actualizado con éxito");
      fetchSocios(searchTerm);
    } catch (err) {
      const msg = err.response?.data?.message || "Error al cambiar el estado.";
      setErrorMessage(Array.isArray(msg) ? msg.join(", ") : msg);
    }
  };

  const handleSearch = () => fetchSocios(searchTerm);
  const handleClearSearch = () => {
    setSearchTerm("");
    fetchSocios("");
  };
  
 
  const handleTabChange = (event, newValue) => {
    setVistaActual(newValue);
  };

  // Lógica de renderizado (filtrado)
  const sociosFiltrados = socios.filter((socio) => {
    if (vistaActual === "activos") return socio.estado?.nombre === "Activo";
    if (vistaActual === "inactivos") return socio.estado?.nombre === "Inactivo";
    if (vistaActual === "historial") return socio.estado?.nombre === "Historial";
    return false;
  });

  
  return (
    <Container maxWidth="xl">
      <Typography variant="h4" component="h1" gutterBottom>
      Listado y Gestión de Socios
      </Typography>

      
      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        
        
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs 
  value={vistaActual} 
  onChange={handleTabChange} 
  sx={{
    '& .MuiTabs-indicator': {
      display: 'none',
    }
  }}
>
  <Tab label="Activos" value="activos" />
  <Tab label="Inactivos" value="inactivos" />
  <Tab label="Historial" value="historial" />
</Tabs>
        </Box>

        {/*Barra de Búsqueda */}
        <Box sx={{ p: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
          <TextField
            label="Buscar por nombre, apellido, email, categoría"
            variant="outlined"
            size="small"
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
          />
          <Button variant="contained" color="primary" onClick={handleSearch}>
            Buscar
          </Button>
          <Button variant="contained" color="success" onClick={handleClearSearch}>
            Limpiar
          </Button>
        </Box>

        {/* Contenido de la Tabla*/}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ m: 2 }}>{error}</Alert>
        ) : sociosFiltrados.length === 0 ? (
          <Alert severity="info" sx={{ m: 2 }}>
            No hay socios en la vista "{vistaActual}".
          </Alert>
        ) : (
          <TableContainer sx={{ maxHeight: '60vh' }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  {columns.map((col) => {
                    // Lógica para ocultar columnas
                    if (vistaActual === "activos" && (col === "Fecha de baja" || col === "Motivo baja")) {
                      return null;
                    }
                    return <TableCell key={col} sx={{ fontWeight: 'bold' }}>{col}</TableCell>;
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                {sociosFiltrados.map((socio) => (
                  <TableRow key={socio.id} hover>
                    <TableCell>{socio.id}</TableCell>
                    <TableCell>{socio.nombre}</TableCell>
                    <TableCell>{socio.apellido}</TableCell>
                    <TableCell>{socio.email}</TableCell>
                    <TableCell>{socio.direccion}</TableCell>
                    <TableCell>{format(new Date(socio.fechaAlta), 'dd/MM/yyyy')}</TableCell>
                    <TableCell>{socio.nroTelefono}</TableCell>

                    {vistaActual !== "activos" && (
                      <>
                        <TableCell>
                          {socio.fechaBaja ? format(new Date(socio.fechaBaja), 'dd/MM/yyyy') : ""}
                        </TableCell>
                        <TableCell>{socio.motivoBaja || ""}</TableCell>
                      </>
                    )}

                    <TableCell>{socio.categoria?.nombre}</TableCell>
                    
                    {/* Botones de Acción */}
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        {vistaActual === "activos" && (
                          <>
                            <Button variant="contained" color="primary" size="small" onClick={() => handleAbrirModalEditar(socio)}>
                              Editar
                            </Button>
                            <Button variant="contained" color="error" size="small" onClick={() => handleChangeEstado(socio, 2)}>
                              Pasar a Inactivo
                            </Button>
                          </>
                        )}
                        {vistaActual === "inactivos" && (
                          <>
                            <Button variant="contained" color="success" size="small" onClick={() => handleChangeEstado(socio, 1)}>
                              Pasar a Activo
                            </Button>
                            <Button variant="contained" color="error" size="small" onClick={() => handleChangeEstado(socio, 3)}>
                              Pasar a Historial
                            </Button>
                          </>
                        )}
                        {vistaActual === "historial" && (
                          <Button variant="contained" color="success" size="small" onClick={() => handleChangeEstado(socio, 1)}>
                            Pasar a Activo
                          </Button>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Modal de Edición */}
      <Dialog open={isModalOpen} onClose={handleCerrarModal}>
        <DialogTitle>Editar Socio</DialogTitle>
        <Box component="form" onSubmit={handleFormSubmit} noValidate>
          <DialogContent>
            {/* Grilla para el formulario del modal */}
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField name="nombre" label="Nombre" value={formData.nombre} onChange={handleFormChange} fullWidth />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField name="apellido" label="Apellido" value={formData.apellido} onChange={handleFormChange} fullWidth />
              </Grid>
              <Grid item xs={12}>
                <TextField name="email" label="Email" type="email" value={formData.email} onChange={handleFormChange} fullWidth />
              </Grid>
              <Grid item xs={12} sm={8}>
                <TextField name="direccion" label="Dirección" value={formData.direccion} onChange={handleFormChange} fullWidth />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField name="nroTelefono" label="Teléfono" value={formData.nroTelefono} onChange={handleFormChange} fullWidth />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel id="cat-modal-label">Categoría</InputLabel>
                  <Select
                    labelId="cat-modal-label"
                    name="id_categoria"
                    value={formData.id_categoria}
                    label="Categoría"
                    onChange={handleFormChange}
                  >
                    <MenuItem value="" disabled>-- Seleccione --</MenuItem>
                    {categoriasList.map((cat) => (
                      <MenuItem key={cat.id} value={cat.id}>{cat.nombre}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: '0 24px 24px' }}>
            <Button onClick={handleCerrarModal} color="error">Cancelar</Button>
            <Button type="submit" variant="contained" color="primary">Guardar Cambios</Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Notificaciones Snackbar */}
      <Snackbar open={!!successMessage} autoHideDuration={4000} onClose={() => setSuccessMessage(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setSuccessMessage(null)} severity="success" sx={{ width: '100%' }}>
          {successMessage}
        </Alert>
      </Snackbar>
      <Snackbar open={!!errorMessage} autoHideDuration={6000} onClose={() => setErrorMessage(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setErrorMessage(null)} severity="error" sx={{ width: '100%' }}>
          {errorMessage}
        </Alert>
      </Snackbar>

    </Container>
  );
}


export default VerSocioPage;