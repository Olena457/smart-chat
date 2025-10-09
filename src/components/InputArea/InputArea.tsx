// import { Box, TextField, Button } from "@mui/material";
// import { useState } from "react";

// type Props = {
//   onSend: (text: string) => void;
// };

// export const InputArea = ({ onSend }: Props) => {
//   const [text, setText] = useState("");

//   const handleSend = () => {
//     if (text.trim()) {
//       onSend(text);
//       setText("");
//     }
//   };

//   return (
//     <Box sx={{ display: "flex", mt: 2 }}>
//       <TextField
//         fullWidth
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Enter a query..."
       
//       />
//       <Button variant="contained" onClick={handleSend} sx={{ ml: 1 }}>
//         Send
//       </Button>
//     </Box>
//   );
// };
import { Box, TextField, Button } from "@mui/material";
import { useState } from "react";
import React from "react"; 

type Props = {
  onSend: (text: string) => void;
  disabled: boolean;
};

export const InputArea = ({ onSend, disabled }: Props) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text);
      setText("");
    }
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