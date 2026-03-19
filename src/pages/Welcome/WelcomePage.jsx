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
        alignItems: "center"
      }}
    >

      <img src={imagenIoT} alt="IoT" style={{ width: "1500px" }} />

      <Typography variant="h3">
        Bienvenidos a mi proyecto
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