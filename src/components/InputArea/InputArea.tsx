
import { Box, TextField, Button,useTheme } from "@mui/material";
import { useState } from "react";
import React from "react"; 

type Props = {
  onSend: (text: string) => void;
  onClear: () => void;
  disabled: boolean;
};

export const InputArea = ({ onSend, onClear, disabled }: Props) => {
  const [text, setText] = useState("");
  const theme = useTheme();

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text);
      setText("");
    }
  };

  const handleClear = () => {
    onClear();
    setText("");
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !disabled) {
      handleSend();
      e.preventDefault();
    }
  };

  const clearButtonStyles = {
    ml: 1,
    ...(theme.palette.mode === "dark" && {
      borderColor: theme.palette.common.white,
      color: theme.palette.common.white,
      "&:hover": {
        borderColor: theme.palette.grey[400],
      },
    }),
    ...(theme.palette.mode === "light" && {
      borderColor: theme.palette.primary.main,
      color: theme.palette.primary.main,
      "&:hover": {
        borderColor: theme.palette.grey[300],
      },
    }),
  };

  return (
    <Box sx={{ display: "flex", mt: 2 }}>
      <TextField
        fullWidth
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={disabled ? "Waiting for response..." : "Enter a query..."}
        disabled={disabled}
      />

      <Button
        variant="contained"
        onClick={handleSend}
        sx={{ ml: 1 }}
        disabled={disabled}
      >
        {disabled ? "..." : "Send"}
      </Button>

      <Button
        variant="outlined"
        onClick={handleClear}
        sx={clearButtonStyles}
        disabled={disabled}
      >
        Clear
      </Button>
    </Box>
  );
};