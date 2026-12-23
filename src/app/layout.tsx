import type { Metadata } from "next";
import "./globals.css";
import AIChatbot from "@/components/AIChatbot";
import GoogleProvider from "@/components/GoogleProvider";

export const metadata: Metadata = {
  title: "Bechedaw | Community Buy & Sell Marketplace",
  description:
    "Buy and sell pre-owned products easily with Bechedaw. A trusted community marketplace.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <GoogleProvider>
          {children}
          <AIChatbot />
        </GoogleProvider>
      </body>
    </html>
  );
}
