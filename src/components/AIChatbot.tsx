"use client";

import { useState } from "react";

type Message = {
  role: "user" | "ai";
  text: string;
};

type Product = {
  _id: string;
  title: string;
  price: number;
  images?: string[];
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Hello! 👋 I'm your Bechedaw shopping assistant. Tell me what you're looking for, and I'll help you find the right product.",
    },
  ]);

  const [products, setProducts] = useState<Product[]>([]);

  const sendMessage = async (text?: string) => {
    const userMessage = (text || input).trim();

    if (!userMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setInput("");
    setLoading(true);
    setProducts([]);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/ai/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: userMessage,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      const data = result.data || result;

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
        text: data.aiResponse || data.answer || "Sorry, I could not find an answer.",
        },
      ]);

      setProducts(data.suggestedProducts || []);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            error instanceof Error
              ? error.message
              : "Unable to connect. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-[540px] w-[370px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-5 py-5 text-white">

            <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10" />
            <div className="absolute -bottom-12 right-20 h-28 w-28 rounded-full bg-white/10" />

            <div className="relative flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-inner backdrop-blur">
                  ✨
                </div>

                <div>
                  <h3 className="text-lg font-bold tracking-wide">
                    Bechedaw AI
                  </h3>

                  <div className="mt-1 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    <p className="text-xs text-blue-100">
                      Your personal shopping assistant
                    </p>
                  </div>
                </div>

              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-lg transition hover:bg-white/25"
                aria-label="Close chatbot"
              >
                ✕
              </button>

            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 px-4 py-5">

            <div className="text-center">
              <span className="rounded-full bg-white px-3 py-1 text-[10px] font-medium text-gray-400 shadow-sm">
                YOUR SHOPPING ASSISTANT
              </span>
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-end gap-2 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {message.role === "ai" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-sm">
                    ✨
                  </div>
                )}

                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                    message.role === "user"
                      ? "rounded-br-sm bg-blue-600 text-white"
                      : "rounded-bl-sm border border-gray-100 bg-white text-gray-700"
                  }`}
                >
                  {message.text}
                </div>

              </div>
            ))}

            {loading && (
              <div className="flex items-end gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-100">
                  ✨
                </div>

                <div className="rounded-2xl rounded-bl-sm border bg-white px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-500" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-500 [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-blue-500 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}

            {/* Recommended Products */}
            {products.length > 0 && (
              <div className="space-y-3 pl-10">

                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Recommended for you
                </p>

                {products.map((product) => (
                  <div
                    key={product._id}
                    className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >

                    {product.images?.[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="h-16 w-16 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-100 text-2xl">
                        📦
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm font-semibold text-gray-800">
                        {product.title}
                      </p>

                      <p className="mt-1 text-sm font-bold text-blue-700">
                        ৳{product.price.toLocaleString("en-BD")}
                      </p>

                      <span className="text-[10px] font-medium text-green-600">
                        ✓ Available on Bechedaw
                      </span>
                    </div>

                  </div>
                ))}

              </div>
            )}

          </div>

          {/* Quick Suggestions */}
          {messages.length === 1 && (
            <div className="border-t border-gray-100 bg-white px-4 pt-3">
              <p className="mb-2 text-xs font-semibold text-gray-500">
                TRY ASKING
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Smartphone under 20000 BDT",
                  "Find a laptop",
                  "Show me electronics",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 transition hover:bg-blue-100"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-gray-100 bg-white p-4">

            <div className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-2 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-50">

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
                placeholder="Ask me anything..."
                className="min-w-0 flex-1 bg-transparent px-2 text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />

              <button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                ➤
              </button>

            </div>

            <p className="mt-2 text-center text-[10px] text-gray-400">
              Powered by Bechedaw AI
            </p>

          </div>

        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-3xl text-white shadow-xl shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl"
        aria-label="Open AI Chatbot"
      >
        {isOpen ? "✕" : "✦"}
      </button>

    </div>
  );
}