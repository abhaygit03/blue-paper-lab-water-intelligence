import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blue Paper Lab",
  description: "Water intelligence platform for sample collection and BWI scoring"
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
