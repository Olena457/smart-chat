import { createContext, useContext } from "react";
type ThemeToggleFunction = () => void;
export const ThemeToggleContext = createContext<ThemeToggleFunction>(() => {});
export const useThemeToggle = () => useContext(ThemeToggleContext);
