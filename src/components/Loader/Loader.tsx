import { Box, Typography, useTheme, useMediaQuery } from "@mui/material";
import { GridLoader } from "react-spinners";

type Props = {
  message?: string;
};

export const Loader = ({ message = "AI prosses the request…" }: Props) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        py: 4,
        px: 2,
        textAlign: "center",
      }}
    >
      <GridLoader
        color={
          theme.palette.mode === "dark" ? "#6a4482ff" : "rgba(144, 97, 168, 1)"
        }
        size={isMobile ? 10 : 15}
        margin={2}
        loading={true}
      />
      <Typography
        variant={isMobile ? "body2" : "body1"}
        sx={{ color: theme.palette.text.secondary }}
      >
        {message}
      </Typography>
    </Box>
  );
};
