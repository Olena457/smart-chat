import { Box } from "@mui/material";
import { MessageComponent } from "../MessageComponent/MessageComponent";

type Message = {
  sender: "user" | "ai";
  content: string;
};

type Props = {
  messages: Message[];
};

export const ChatWindow = ({ messages }: Props) => (
  <Box sx={{ height: "60vh", overflowY: "auto", p: 2 }}>
    {messages.map((msg, i) => (
      <MessageComponent key={i} sender={msg.sender} content={msg.content} />
    ))}
  </Box>
);
