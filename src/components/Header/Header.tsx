import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import { useThemeToggle } from "../../context/ThemeContext";

export const Header = () => {
  const toggleTheme = useThemeToggle();


  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          AI Smart Chat
        </Typography>
        <IconButton color="inherit" onClick={toggleTheme}>
         
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};
