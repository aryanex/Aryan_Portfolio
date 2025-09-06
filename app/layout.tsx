import type { Metadata } from "next";
import {Inter} from "next/font/google"
import "./globals.css";

const inter = Inter({ subsets: ["latin"]});

export const metadata: Metadata = {
  title: "Aryan Mane",
  description: "Dev Portfolio for Aryan Mane",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} aninitialiased`}
      >
        {children}
      </body>
    </html>
  );
}
