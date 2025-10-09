import { Box, TextField, Button } from "@mui/material";
import { useState } from "react";

type Props = {
  onSend: (text: string) => void;
};

export const InputArea = ({ onSend }: Props) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (text.trim()) {
      onSend(text);
      setText("");
    }
  };

  return (
    <Box sx={{ display: "flex", mt: 2 }}>
      <TextField
        fullWidth
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a query..."
       
      />
      <Button variant="contained" onClick={handleSend} sx={{ ml: 1 }}>
        Send
      </Button>
    </Box>
  );
};