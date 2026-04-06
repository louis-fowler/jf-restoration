import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";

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
      <body>
        <Header />
        <main className="main">{children}</main>
        <footer className="site-footer">
          <div className="container">
            © {new Date().getFullYear()} John Fowler Restoration · Auckland,
            New Zealand
          </div>
        </footer>
      </body>
    </html>
  );
}
