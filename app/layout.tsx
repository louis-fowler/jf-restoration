import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "John Fowler Restoration",
  description:
    "Antique and vintage furniture restoration in Auckland, New Zealand. Over 25 years of experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
