// import { AppBar, Toolbar, Typography } from "@mui/material";
// import { ToggleButton } from "../ToggleButton/ToggleButton";
// import { useThemeToggle } from "../../context/ThemeContext";

// export const Header = () => {
//   const toggleTheme = useThemeToggle();


//   return (
//     <AppBar position="static">
//       <Toolbar>
//         <Typography variant="h6" sx={{ flexGrow: 1 }}>
//           AI Smart Chat
//         </Typography>
//         <ToggleButton color="inherit" onClick={toggleTheme}>
         
//         </ToggleButton>
//       </Toolbar>
//     </AppBar>
//   );
// };
import { AppBar, Toolbar, Typography } from "@mui/material";

import logoSvg from "../../assets/smart.svg";

import { ToggleButton } from "../ToggleButton/ToggleButton";

export const Header = () => {
  return (
    <AppBar position="static">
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