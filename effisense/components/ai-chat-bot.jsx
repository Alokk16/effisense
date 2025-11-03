"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"; // You already have this
import { Input } from "@/components/ui/input";
import { MessageCircle } from "lucide-react";
import { ClipLoader } from "react-spinners"; // You have this from your package.json

export function AiChatBot() {
  // 1. Manage state with useState instead of useChat
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 2. Create a ref to auto-scroll the chat
  const chatContainerRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // 3. Create our own handleSubmit function
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input) return;

    setIsLoading(true);
    const userMessage = { id: Date.now().toString(), role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput(""); // Clear input immediately

    try {
      // 4. Manually call the API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.body) {
        throw new Error("No response body.");
      }

      // 5. Manually handle the streaming response
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantResponse = "";
      let assistantMessageId = (Date.now() + 1).toString();

      // Add a blank message shell for the AI
      setMessages((prev) => [
        ...prev,
        { id: assistantMessageId, role: "assistant", content: "" },
      ]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        assistantResponse += chunk;

        // Update the last message (the AI's) with the new text
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessageId
              ? { ...msg, content: assistantResponse }
              : msg
          )
        );
      }
    } catch (error) {
      console.error("Chat error:", error);
      // Add an error message to the chat
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Sorry, I ran into an error. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="ghost" size="icon">
          <MessageCircle className="h-5 w-5" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-md">
          <DrawerHeader>
            <DrawerTitle>AI Finance Assistant</DrawerTitle>
          </DrawerHeader>
          <div className="p-4 pb-0">
            {/* Chat message list */}
            <div
              ref={chatContainerRef}
              className="flex flex-col h-64 overflow-y-auto space-y-4 pr-4"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg max-w-[80%] whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-blue-500 text-white"
                        : "bg-neutral-100"
                    }`}
                  >
                    {m.content}
                    {/* Show a blinking cursor for the last, empty AI message */}
                    {isLoading &&
                      m.role === "assistant" &&
                      m.content.length === 0 && (
                        <span className="animate-pulse">|</span>
                      )}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat input form */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-4">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="How much did I spend on food?"
                disabled={isLoading}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <ClipLoader size={20} color="white" />
                ) : (
                  "Send"
                )}
              </Button>
            </form>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}