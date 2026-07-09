import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import MainLayout from "./components/MainLayout";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "Learn Sanskrit",
  description: "A web app to help students learn Samskritham (Sanskrit)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sa" className={geist.variable}>
      <body className="antialiased font-[var(--font-geist-sans)]">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
