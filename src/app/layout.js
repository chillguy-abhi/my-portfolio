import { Geist, Geist_Mono } from "next/font/google";
import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import "./globals.css";
import { motion } from "framer-motion";
import MotionWrapper from "@/components/MotionWrapper";
import ToasterProvider from "@/components/ToasterProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Abhishek Portfolio",
  description: "Full Stack Developer Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        
        {/* 🔥 Cursor Glow */}
        <CursorGlow />
        <Navbar />
        <ToasterProvider />
        <MotionWrapper>
          {/* Main Content */}
          {children}
        </MotionWrapper>
          
        
        

      </body>
    </html>
  );
}