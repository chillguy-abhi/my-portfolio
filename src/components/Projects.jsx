"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "FairWork Platform",
    desc: "A platform connecting users with fair work opportunities, focusing on transparency and efficiency.",
    tech: ["React", "Node.js", "MongoDB"],
    image: "/project2.png",
    live: "#",
    github: "#",
  },
  {
    title: "3D Portfolio",
    desc: "A modern developer portfolio with 3D elements and smooth animations.",
    tech: ["Next.js", "Tailwind", "Spline"],
    image: "/project1.png",
    live: "#",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen px-10 py-20 bg-black text-white"
    >
      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-12 text-center"
      >
        Projects
      </motion.h2>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md hover:scale-[1.02] transition"
          >
            {/* IMAGE */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {project.desc}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-sm px-3 py-1 bg-white/10 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="flex gap-4">
                <a
                  href={project.live}
                  className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition"
                >
                  Live
                </a>

                <a
                  href={project.github}
                  className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/10 transition"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}