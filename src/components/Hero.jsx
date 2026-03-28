"use client";
import SplineScene from "./SplineScene";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";

const roles = [
  "Full Stack Developer",
  "Problem Solver",
  "Hackathon Builder",
  "Creative Coder",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // 🔥 PARALLAX LOGIC
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -100]);

  useEffect(() => {
    if (index === roles.length) return;

    if (subIndex === roles[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 1000);
      return;
    }

    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
      setText(roles[index].substring(0, subIndex));
    }, deleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  return (
    <section 
    id="home"
    className="relative min-h-screen flex items-center justify-between px-10 bg-black text-white overflow-hidden">
      
      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

      {/* LEFT */}
      <div className="max-w-xl z-10">
        
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold leading-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
            Abhishek
          </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-2xl mt-4 text-gray-300"
        >
          {text}
          <span className="animate-pulse">|</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-gray-400"
        >
          I craft immersive, high-performance web experiences using modern
          technologies like Next.js, React, and more.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-8 flex gap-4"
        >
          <motion.a
  href="/abhishek_resume.pdf"
  download="abhishek_resume.pdf"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg inline-block"
>
  <FaDownload />Download CV
</motion.a>

          <button className="px-6 py-3 border border-gray-600 rounded-xl backdrop-blur-md hover:bg-white/10 transition">
            <a href="#contact">Contact Me</a>
          </button>
        </motion.div>
      </div>

      {/* 🔥 RIGHT SIDE WITH PARALLAX */}
      <motion.div
        style={{ y }}
        className="hidden md:block w-[500px] h-[500px]"
      >
        <SplineScene />
      </motion.div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-gray-500 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-gray-400 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}