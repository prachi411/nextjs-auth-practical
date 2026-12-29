import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Next App",
  description: "My Next.js application",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        {/* Header */}
        <header className="bg-blue-600 text-white p-4">
          <nav className="container mx-auto flex justify-between">
            <span className="text-xl font-bold">
              My Application
            </span>

            <Link href="/" className="hover:underline">
              Home
            </Link>
          </nav>
        </header>

        {/* Page Content */}
        <main className="flex-1 container mx-auto p-4">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white p-4 text-center">
          <p>Copyright © 2026 My Application</p>
        </footer>

      </body>
    </html>
  );
}
