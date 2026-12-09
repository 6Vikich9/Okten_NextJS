import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata =
{
  title: "Cars",
  description: "Каталог автівок",
};

export default function RootLayout({ children }: { children: React.ReactNode })
{
  return (
      <html lang="uk">
      <body>
      <header className="header">
        <nav className="container nav">
          <Link href="/cars">Автівки</Link>
          <Link href="/cars/new">Додати авто</Link>
        </nav>
      </header>
      <main className="container">{children}</main>
      </body>
      </html>
  );
}

