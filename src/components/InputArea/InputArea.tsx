
import { Box, TextField, Button } from "@mui/material";
import { useState } from "react";
import React from "react"; 

type Props = {
  onSend: (text: string) => void;
  onClear: () => void;
  disabled: boolean;
};

export const InputArea = ({ onSend, onClear, disabled }: Props) => {
  const [text, setText] = useState("");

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
        variant="outlined"
        onClick={handleClear}
        sx={{ ml: 1 }}
        disabled={disabled}
      >
        Clear
      </Button>

      <Button
        variant="contained"
        onClick={handleSend}
        sx={{ ml: 1 }}
        disabled={disabled}
      >
        {disabled ? "..." : "Send"}
      </Button>
    </Box>
  );
};