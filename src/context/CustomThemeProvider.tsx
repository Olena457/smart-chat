// import { createTheme, ThemeProvider } from "@mui/material/styles";
// import { useMemo, useState } from "react";
// import { ThemeToggleContext } from "./ThemeContext";
// import React from "react";

// export const CustomThemeProvider = ({
//   children,
// }: {
//   children: React.ReactNode;
// }) => {
//   const [mode, setMode] = useState<"light" | "dark">("light");

//   const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

//   return (
//     <ThemeToggleContext.Provider
//       value={() => setMode((prev) => (prev === "light" ? "dark" : "light"))}
//     >
//       <ThemeProvider theme={theme}>{children}</ThemeProvider>
//     </ThemeToggleContext.Provider>
//   );
// };
import React, { useMemo, useState, useEffect } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { getAppTheme } from "../../src/theme"; 
import { ThemeToggleContext } from "./ThemeContext";

type Props = {
  children: React.ReactNode;
};

export const CustomThemeProvider = ({ children }: Props) => {
  const [mode, setMode] = useState<"light" | "dark">("light");

  const theme = useMemo(() => getAppTheme(mode), [mode]);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", mode === "dark");
  }, [mode]);

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeToggleContext.Provider value={toggleTheme}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeToggleContext.Provider>
  );
};
