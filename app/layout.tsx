import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khizar Hayat — Digital Craft & Development",
  description: "Independent software developer crafting thoughtful digital experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}