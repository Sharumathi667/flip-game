import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zoo Match! | Animal Memory Card Game",
  description: "Test your memory skills by matching cute zoo animals in this playful and fun memory card matching game! Built with Next.js, React, and glassmorphism styling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
