
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auth Guide | OAuth Setup Guides",
  description:
    "Find clear OAuth setup instructions, understand permissions, and troubleshoot integrations.",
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
