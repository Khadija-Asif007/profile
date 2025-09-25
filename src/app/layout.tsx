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
        {children}
      </body>
    </html>
  );
}
