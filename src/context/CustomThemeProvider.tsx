import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useMemo, useState } from "react";
import { ThemeToggleContext } from "./ThemeContext";
import React from "react";

export const CustomThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [mode, setMode] = useState<"light" | "dark">("light");

  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

  return (
    <ThemeToggleContext.Provider
      value={() => setMode((prev) => (prev === "light" ? "dark" : "light"))}
    >
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeToggleContext.Provider>
  );
};
