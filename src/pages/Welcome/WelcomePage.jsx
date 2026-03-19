import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import imagenIoT from "../../assets/iot.png.webp";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        px: 2
      }}
    >
      <img src={imagenIoT} alt="IoT" style={{ width: "1500px" }} />

      <Typography variant="h3" sx={{ mt: 2 }}>
        Bienvenidos a mi proyecto
      </Typography>

      <Typography
        variant="h6"
        sx={{
          mt: 1,
          color: "gray",
          textAlign: "center",
          maxWidth: "800px"
        }}
      >
        Este sistema está diseñado para monitorear y controlar dispositivos inteligentes dentro del hogar,
        permitiendo una gestión eficiente, segura y automatizada de los diferentes espacios.
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/dashboard")}
        sx={{ mt: 3 }}
      >
        Mostrar Panel
      </Button>
    </Box>
  );
}