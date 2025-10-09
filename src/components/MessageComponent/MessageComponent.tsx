
// import { Box, Typography, Paper, useTheme } from "@mui/material";

// type Props = {
//   sender: "user" | "ai";
//   content: string;
// };

// export const MessageComponent = ({ sender, content }: Props) => {
//   const theme = useTheme();

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         justifyContent: sender === "user" ? "flex-end" : "flex-start",
//         mb: 1,
//       }}
//     >
//       <Paper
//         elevation={2}
//         sx={{
//           p: 1.5,
//           maxWidth: "70%",
//           backgroundColor:
//             sender === "user"
//               ? theme.palette.mode === "light"
//                 ? theme.palette.primary.light
//                 : theme.palette.secondary.main
//               : theme.palette.mode === "light"
//               ? theme.palette.background.paper
//               : theme.palette.primary.light,

//           color:
//             sender === "user"
//               ? theme.palette.mode === "light"
//                 ? "#fff"
//                 : "#fff"
//               : theme.palette.mode === "light"
//               ? theme.palette.text.primary
//               : "#fff",
//         }}
//       >
//         <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
//           {content}
//         </Typography>
//       </Paper>
//     </Box>
//   );
// };
import React from "react"; 
import { Box, Typography, Paper, useTheme } from "@mui/material";

type Props = {
  sender: "user" | "ai";
  content: string;
};

const formatAiContentAsJsx = (text: string) => {
  const hasNumberedList = text.match(/\d+\.\s/);

  if (hasNumberedList) {
    const parts = text.split(/(?=\d+\.\s)/).filter((p) => p.trim() !== "");
    const introduction =
      parts[0] && !parts[0].match(/^\d+\.\s/) ? parts.shift() : null;

    const elements: React.JSX.Element[] = [];
    let keyIndex = 0;

    if (introduction) {
      elements.push(
        <Typography
          key={`intro-${keyIndex++}`}
          variant="body2"
          sx={{ mb: 1, whiteSpace: "pre-wrap" }}
        >
          {introduction.trim()}
        </Typography>
      );
    }

    parts.forEach((part) => {
      const match = part.match(/^(\d+\.)\s*(.*)/s);

      if (match) {
        const [, number, restOfText] = match;

        elements.push(
          <Box key={`item-${keyIndex++}`} sx={{ mt: 1 }}>
            <Typography
              component="span"
              variant="body2"
              sx={{ whiteSpace: "pre-wrap" }}
            >
              <strong>{number}</strong> <span>{restOfText.trim()}</span>
            </Typography>
          </Box>
        );
      }
    });

    return elements;
  }

  return [
    <Typography
      key="p0"
      component="span"
      variant="body2"
      sx={{ whiteSpace: "pre-wrap" }}
    >
      {text}
    </Typography>,
  ];
};

export const MessageComponent = ({ sender, content }: Props) => {
  const theme = useTheme();

  const contentToRender =
    sender === "ai" ? formatAiContentAsJsx(content) : content;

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
          p: 2.5, 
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
        {sender === "user" ? (
          <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
            {contentToRender as string}
          </Typography>
        ) : (
          <>{contentToRender}</>
        )}
      </Paper>
    </Box>
  );
};
