import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Spice Hub",
  description: "Sleek restaurant app built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-b from-yellow-50 via-yellow-100 to-yellow-50 min-h-screen`}
      >


        {/* Main Content */}
        <main >{children}</main>

        {/* Footer */}
        <footer className="mt-10 py-6 text-center text-gray-500">
          © 2025 Spice Hub. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
