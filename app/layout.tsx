import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Food Finder",
  description: "Map-first restaurant discovery powered by TinyFish and open-web evidence."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
