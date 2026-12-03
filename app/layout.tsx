import { Suspense, type ReactNode } from "react";
import Menu from "@/components/menu/Menu";
import { Geist, Geist_Mono } from "next/font/google";
import {Metadata} from "next";

const geistSans = Geist(
{
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono(
{
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata =
{
  title: "Home page",
  description: "Page with users, posts and comments",

};

export default function RootLayout({ children }: { children: ReactNode })
{
  return (
      <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
      <Suspense fallback={null}>
        <Menu />
      </Suspense>
      {children}
      </body>
      </html>
  );
}
