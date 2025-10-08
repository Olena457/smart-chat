
import './App.css'

import { Container } from "@mui/material";
import { useState } from "react";
import { Header } from "./components/Header/Header";
import { ChatWindow } from "./components/ChatWindow/ChatWindow";
import { InputArea } from "./components/InputArea/InputArea";
import { CustomThemeProvider } from "./context/CustomThemeProvider";

type Message = {
  sender: "user" | "ai";
  content: string;
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSend = (text: string) => {
    setMessages([...messages, { sender: "user", content: text }]);
    // query Mistral API
    setMessages((prev) => [
      ...prev,
      { sender: "ai", content: "Відповідь ШІ..." },
    ]);
  };

  return (
    <CustomThemeProvider>
      <Header />
      <Container maxWidth="sm">
        <ChatWindow messages={messages} />
        <InputArea onSend={handleSend} />
      </Container>
    </CustomThemeProvider>
  );
}