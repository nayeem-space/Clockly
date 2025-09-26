import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ClerkProvider } from "@clerk/nextjs";

export const metadata: Metadata = {
  title: "Clockly",
  description: "Schedule meetings and manage events",
};

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <Header />
        <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
          <body className={inter.className}>{children}</body>
        </main>
        <Footer />
      </html>
    </ClerkProvider>
  );
}
