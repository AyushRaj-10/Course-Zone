"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaClock, FaLayerGroup, FaArrowLeft } from "react-icons/fa";
import { courseDetails } from "../data";

export default function CoursePage({ params }) {
  const { slug } = React.use(params);
  const router = useRouter();

  const course = courseDetails.find(
    (c) => c.title.toLowerCase().includes(slug.toLowerCase())
  );

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-slate-800/60 p-8 shadow-xl backdrop-blur-lg border border-slate-700/60 max-w-lg text-center"
        >
          <h1 className="text-2xl font-bold text-red-400">Course Not Found</h1>
          <p className="mt-2 text-slate-400">
            The course you’re looking for doesn’t exist or the link is broken.
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500/90 px-4 py-2 font-semibold text-slate-950 hover:bg-emerald-400 transition"
          >
            <FaArrowLeft /> Back to Courses
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="mx-auto max-w-3xl rounded-3xl bg-slate-800/60 p-8 shadow-2xl backdrop-blur-lg border border-slate-700/60"
      >
        {/* Title */}
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          {course.title}
        </h1>

        {/* Meta info */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1 text-emerald-400">
            <FaClock /> {course.duration}
          </span>
          <span className="flex items-center gap-2 rounded-lg bg-cyan-500/10 px-3 py-1 text-cyan-400">
            <FaLayerGroup /> {course.level}
          </span>
        </div>

        {/* Projects */}
        <h3 className="mt-8 text-xl font-semibold text-slate-100">
          Projects You Can Build:
        </h3>
        <ul className="mt-4 space-y-3">
          {course.projects.map((project) => (
            <motion.li
              key={project.id}
              whileHover={{ scale: 1.02 }}
              className="rounded-xl bg-slate-700/50 px-4 py-3 text-slate-200 transition hover:bg-slate-600/50 cursor-pointer"
            >
              {project.title}
            </motion.li>
          ))}
        </ul>

        {/* Back Button */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => router.push("/")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800 px-4 py-2 text-slate-300 hover:bg-slate-700 transition"
          >
            <FaArrowLeft /> Back to Courses
          </button>
        </div>
      </motion.div>
    </div>
  );
}
