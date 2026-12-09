import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata =
{
  title: "Cars",
  description: "Catalogue cars",
};

export default function RootLayout({ children }: { children: React.ReactNode })
{
  return (
      <html lang="uk">
      <body>
      <header className="header">
        <nav className="container nav">
          <Link href="/cars">Cars</Link>
          <Link href="/cars/new">Add car</Link>
        </nav>
      </header>
      <main className="container">{children}</main>
      </body>
      </html>
  );
}

