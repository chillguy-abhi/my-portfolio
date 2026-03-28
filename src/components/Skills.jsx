"use client";

import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiPostman,
  SiFigma,
} from "react-icons/si";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: FaReact, level: 90 },
      { name: "Next.js", icon: SiNextdotjs, level: 85 },
      { name: "Tailwind", icon: SiTailwindcss, level: 90 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: FaNodeJs, level: 80 },
      { name: "Express", icon: SiExpress, level: 75 },
      { name: "MongoDB", icon: SiMongodb, level: 80 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: FaGitAlt, level: 85 },
      { name: "Postman", icon: SiPostman, level: 80 },
      { name: "Figma", icon: SiFigma, level: 70 },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition min-h-screen px-10 py-20 bg-black text-white"
    >
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-12"
      >
        Skills
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-10">
        {skills.map((group, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <h3 className="text-xl font-semibold mb-6">
              {group.category}
            </h3>

            {group.items.map((skill, idx) => {
  const Icon = skill.icon;

  return (
    <div key={idx} className="mb-5">
      
      {/* TOP ROW */}
      <div className="flex justify-between items-center mb-1">
        
        <div className="flex items-center gap-2">
          <Icon className="text-lg text-blue-400" />
          <span>{skill.name}</span>
        </div>

        <span className="text-sm text-gray-400">
          {skill.level}%
        </span>
      </div>

      {/* PROGRESS BAR */}
      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1 }}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </div>
    </div>
  );
})}
          </motion.div>
        ))}
      </div>
    </section>
  );
}