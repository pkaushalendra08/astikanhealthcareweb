import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "Astikan Healthcare",
  description: "Astikan Healthcare is an AI based Health Navigation Engine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        
          <Navbar />
          {children}
          <Footer />
        
      </body>
    </html>
  );
}
