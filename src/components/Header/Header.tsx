
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import logoSvg from "../../assets/smart.svg";
import { ToggleButton } from "../ToggleButton/ToggleButton";

export const Header = () => {
  const theme = useTheme();

  const headerBg = theme.headerFooterBg;

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: headerBg,
        boxShadow: "none",
      }}
    >
      <Toolbar>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            marginRight: "8px",
          }}
        >
          <img
            src={logoSvg}
            alt="AI Chat Advisor Logo"
            style={{
              width: "24px",
              height: "24px",
            }}
          />
        </span>

        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Smart Chat
        </Typography>

        <ToggleButton />
      </Toolbar>
    </AppBar>
  );
};