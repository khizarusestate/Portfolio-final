import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Khizar Hayat — Digital Experiences, Crafted with Purpose",
  description:
    "Independent software developer creating refined digital products, modern web experiences and thoughtful interfaces.",
  metadataBase: new URL("https://sofengkhizar.vercel.app"),
  openGraph: {
    title: "Khizar Hayat — Software Developer",
    description: "Digital experiences, crafted with purpose.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}