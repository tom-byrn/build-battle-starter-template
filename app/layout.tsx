import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Build Battle Starter",
  description: "A clean starter screen for Build Battle submissions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
