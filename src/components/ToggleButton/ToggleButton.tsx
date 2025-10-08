
import { useTheme } from "@mui/material/styles";
import { useThemeToggle } from "../../context/ThemeContext";
import iconMoon from "../../assets/moon.svg"
import iconSun from "../../assets/sun.svg"

export const ToggleButton = () => {
  const toggleTheme = useThemeToggle();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <button
      onClick={toggleTheme}
      style={{
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: "8px",
      }}
    >
      <img
        src={isDark ? iconMoon : iconSun}
        alt={isDark ? "Dark mode" : "Light mode"}
        style={{ width: "24px", height: "24px" }}
      />
    </button>
  );
};
