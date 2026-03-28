"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 min-h-screen flex flex-col md:flex-row items-center justify-between px-10 py-20 bg-black text-white"
    >
      {/* LEFT */}
      <div className="max-w-xl">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-6"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 mb-4"
        >
          I'm a passionate Full Stack Developer who loves building impactful
          digital products. I focus on creating scalable and user-friendly
          applications using modern technologies.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 mb-4"
        >
          I actively participate in hackathons, where I enjoy solving real-world
          problems under pressure and collaborating with teams to build
          innovative solutions.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-gray-400"
        >
          Currently, I’m focused on improving my skills in full-stack
          development, system design, and building projects that create real
          impact.
        </motion.p>
      </div>

      {/* RIGHT (Stats Cards) */}
      <div className="mt-10 md:mt-0 grid grid-cols-2 gap-6">
        {[
          { title: "Projects", value: "5+" },
          { title: "Hackathons", value: "3+" },
          { title: "Tech Stack", value: "MERN" },
          { title: "Focus", value: "Full Stack" },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold">{item.value}</h3>
            <p className="text-gray-400 text-sm">{item.title}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}