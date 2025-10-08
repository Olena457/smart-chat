import {  Typography, Button, Paper } from "@mui/material";

type Props = {
  message?: string;
  onRetry?: () => void;
};

export const ErrorSmart = ({
  message = "Smart Chat ran into a hiccup. Let’s try again!",
  onRetry,
}: Props) => (
  <Paper
    elevation={3}
    sx={{
      p: 3,
      textAlign: "center",
      maxWidth: 400,
      mx: "auto",
      mt: 4,
      bgcolor: "background.paper",
      border: "1px solid",
      borderColor: "warning.main",
    }}
  >
    <Typography variant="h6" color="warning.main" gutterBottom>
      ⚡ Smart Chat Glitch
    </Typography>
    <Typography variant="body2" sx={{ mb: 2 }}>
      {message}
    </Typography>
    {onRetry && (
      <Button variant="contained" color="warning" onClick={onRetry}>
        Retry
      </Button>
    )}
  </Paper>
);
