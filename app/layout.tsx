import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrueTaste",
  description: "Singapore-first restaurant trust engine built for open-web evidence."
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
