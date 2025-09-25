import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Khadija Asif | Portfolio",
  description: "Personal portfolio of Khadija Asif",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="w-full shadow bg-white">
          <nav className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-2xl font-bold text-indigo-600">Khadija Asif</h1>
            <ul className="hidden md:flex space-x-6 font-medium">
              <li><a href="/" className="hover:text-indigo-600">Home</a></li>
              <li><a href="/about" className="hover:text-indigo-600">About</a></li>
              <li><a href="/contact" className="hover:text-indigo-600">Contact</a></li>
            </ul>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 py-4 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Khadija Asif. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
