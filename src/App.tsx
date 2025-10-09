import "./App.css";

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

const MISTRAL_PROXY_URL = "/.netlify/functions/mistral-proxy";

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleClear = () => {
    setMessages([]);
  };
  const handleSend = async (text: string) => {
    const userMessage: Message = { sender: "user", content: text };
    const loadingMessage: Message = { sender: "ai", content: "..." };

    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setIsLoading(true);

    try {
      const response = await fetch(MISTRAL_PROXY_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userPrompt: text }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const modelResponse =
        data.response || "Sorry, I couldn't get a response.";

      setMessages((prev) => {
        const newMessages = [...prev];
        const lastIndex = newMessages.length - 1;
        if (
          newMessages[lastIndex].sender === "ai" &&
          newMessages[lastIndex].content === "..."
        ) {
          newMessages[lastIndex].content = modelResponse;
        } else {
          newMessages.push({ sender: "ai", content: modelResponse });
        }
        return newMessages;
      });
    } catch (error) {
      console.error("Mistral Chat Error:", error);
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages.push({
          sender: "ai",
          content: "Error: Failed to fetch response (API/Network Issue).",
        });
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CustomThemeProvider>
      <Header />
      <Container maxWidth="md">
        <WelcomeAnimation />
        <ChatWindow messages={messages} isLoading={isLoading} />
        <InputArea
          onSend={handleSend}
          disabled={isLoading}
          onClear={handleClear}
        />
      </Container>
    </CustomThemeProvider>
  );
}
