
import './App.css'

import { Container } from "@mui/material";
import { useState } from "react";
import { WelcomeAnimation } from "./components/WelcomAnimation/WelcomeAnimation";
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
      { sender: "ai", content: "Answer AI..." },
    ]);
  };

  return (
    <CustomThemeProvider>
      <Header />
      <Container maxWidth="sm">
        <WelcomeAnimation />
        <ChatWindow messages={messages} />
        <InputArea onSend={handleSend} />
      </Container>
    </CustomThemeProvider>
  );
}