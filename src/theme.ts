import { createTheme } from "@mui/material/styles";

export const getAppTheme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === "light" ? "rgba(144, 97, 168, 1)" : "#59396dff",
      },
      secondary: {
        main: mode === "light" ? "#b26edcff" : "#196072ff",
      },

      ...(mode === "dark" && {
        background: {
          default: "#1F384C", //  background
          paper: "#1e1e1e",
        },
        text: {
          primary: "#ffffff",
          secondary: "#514c4cff",
        },
      }),
      // Light Mode
      ...(mode === "light" && {
        background: {
          default: "#f5f5f5",
          paper: "#ffffff",
        },
        text: {
          primary: "#1f2937",
          secondary: "#4d535b",
        },
      }),
    },
    typography: {
      fontFamily: ['"Roboto"', "sans-serif"].join(","),
    },
    headerFooterBg: mode === "light" ? "rgba(144, 97, 168, 1)" : "#3e284cff",
  });



