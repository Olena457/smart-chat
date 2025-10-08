import { Box, Typography, Paper } from "@mui/material";

type Props = {
  sender: "user" | "ai";
  content: string;
};

export const MessageComponent = ({ sender, content }: Props) => (
  <Box
    sx={{
      display: "flex",
      justifyContent: sender === "user" ? "flex-end" : "flex-start",
      mb: 1,
    }}
  >
    <Paper elevation={2} sx={{ p: 1.5, maxWidth: "70%" }}>
      <Typography variant="body2">{content}</Typography>
    </Paper>
  </Box>
);
