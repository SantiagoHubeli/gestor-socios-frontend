// En: src/components/Footer.jsx

import React from "react";
import { Box, Container, Typography, Link } from "@mui/material";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: "auto",
        backgroundColor: "background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body1" align="center" gutterBottom>
          © 2025 Proyecto Gestor de Socios
        </Typography>
        
        <Typography variant="body2" color="textSecondary" align="center">
          {"UNIVERSIDAD TECNOLÓGICA NACIONAL"}
        </Typography>

        <Typography variant="body2" color="textSecondary" align="center">
          {"Programación IV backend, frontend"}
        </Typography>

        <Typography variant="body2" color="textSecondary" align="center">
          {"Profesor: Lucas Ferrero"}
        </Typography>

        <Typography
          variant="body2"
          color="textSecondary"
          align="center"
          sx={{ mt: 1 }}
        >
          <Link color="inherit" href="https://github.com/santi">
            {" "}
            {/* <-- Cambiá esto */}
            Mi GitHub
          </Link>
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
