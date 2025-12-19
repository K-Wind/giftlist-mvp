import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GiftList - Semi-Anonymous Gift Registry",
  description: "A guest-friendly gift claiming system for weddings, birthdays, and events",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
