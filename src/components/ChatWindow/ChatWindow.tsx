import { Box } from "@mui/material";
import { MessageComponent } from "../MessageComponent/MessageComponent";
import { Loader } from "../Loader/Loader"; 

type Message = {
  sender: "user" | "ai";
  content: string;
};

type Props = {
  messages: Message[];
  isLoading: boolean; 
};

export const ChatWindow = ({ messages, isLoading }: Props) => (
  <Box sx={{ height: "60vh", overflowY: "auto", p: 2, mx: 'auto'}}>
    {messages.map((msg, i) => (
      <MessageComponent key={i} sender={msg.sender} content={msg.content} />
    ))}

    {isLoading && <Loader />}
  </Box>
);
