import { Box, Container } from "@mui/material";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function AppLayout() {
  return (
    <Box>
      <Navbar />

      <Container
        maxWidth="xl"
        sx={{
          mt: 4,
        }}
      >
        <Outlet />
      </Container>
    </Box>
  );
}

export default AppLayout;