import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontWeight: "bold",
          }}
        >
          Prueba tecnica
        </Typography>

        <Box sx={{
            display: "flex",
            gap: 1,
        }}>
          <Button color="inherit" component={Link} to="/">
            Tickets
          </Button>

          <Button color="inherit" component={Link} to="/import">
            Importar archivo XLS
          </Button>

          <Button color="inherit" component={Link} to="/weekly-payments">
            BONUS
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;