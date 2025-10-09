import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface ThemeOptions {
    headerFooterBg?: string;
  }
}

declare module "@mui/material/styles" {
  interface Theme {
    headerFooterBg: string;
  }
}
