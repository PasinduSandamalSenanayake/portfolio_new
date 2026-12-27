import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { person } from "./content";
import "./globals.css";

// Inter is close to the lettering in the n8n editor, so the page and the workflow image match.
const display = Inter_Tight({ variable: "--font-title", subsets: ["latin"] });
const text = Inter({ variable: "--font-text", subsets: ["latin"] });

const title = `${person.name} | Machine Learning and Full-Stack Developer`;
const description =
  "Computing graduate focused on machine learning and computer vision. Built a CNN-based paddy disease detection system, and ships full-stack web and mobile apps.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#202020",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${text.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
