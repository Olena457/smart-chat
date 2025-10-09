// import { Box, Typography, Paper } from "@mui/material";

// type Props = {
//   sender: "user" | "ai";
//   content: string;
// };

// export const MessageComponent = ({ sender, content }: Props) => (
//   <Box
//     sx={{
//       display: "flex",
//       justifyContent: sender === "user" ? "flex-end" : "flex-start",
//       mb: 1,
//     }}
//   >
//     <Paper elevation={2} sx={{ p: 1.5, maxWidth: "70%" }}>
//       <Typography variant="body2">{content}</Typography>
//     </Paper>
//   </Box>
// );
import { Box, Typography, Paper, useTheme } from "@mui/material";

type Props = {
  sender: "user" | "ai";
  content: string;
};

export const MessageComponent = ({ sender, content }: Props) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: sender === "user" ? "flex-end" : "flex-start",
        mb: 1,
      }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 1.5,
          maxWidth: "70%",
          backgroundColor:
            sender === "user"
              ? theme.palette.mode === "light"
                ? theme.palette.primary.light
                : theme.palette.secondary.main
              : theme.palette.mode === "light"
              ? theme.palette.background.paper
              : theme.palette.primary.light,

          color:
            sender === "user"
              ? theme.palette.mode === "light"
                ? "#fff"
                : "#fff"
              : theme.palette.mode === "light"
              ? theme.palette.text.primary
              : "#fff",
        }}
      >
        <Typography variant="body2">{content}</Typography>
      </Paper>
    </Box>
  );
};