"use client";
import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode,
  FaJava,
  FaPhp,
  FaPython,
  FaReact,
  FaServer,
  FaCloudDownloadAlt,
} from "react-icons/fa";
import { courses , courseDetails  } from "../data";

// ==============================================
// CourseZone — Polished, interactive course grid
// TailwindCSS + Framer Motion + React Icons
// ==============================================

export default function CourseList() {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("title-asc");
  const [dense, setDense] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = (courses || []).filter((c) => {
      const inTitle = String(c?.title || "").toLowerCase().includes(q);
      const inId = String(c?.id || "").toLowerCase().includes(q);
      return q === "" ? true : inTitle || inId;
    });

    const sorted = [...list].sort((a, b) => {
      const at = String(a?.title || "");
      const bt = String(b?.title || "");
      if (sortBy === "title-asc") return at.localeCompare(bt);
      if (sortBy === "title-desc") return bt.localeCompare(at);
      return 0;
    });

    return sorted;
  }, [query, sortBy]);

  const gridClass = dense
    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-[80vw] -translate-x-1/2 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-violet-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 bg-emerald-600/10 blur-2xl rounded-full" />
      </div>

      {/* Header */}
      <header className="mx-auto max-w-6xl px-4 pt-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          className="bg-gradient-to-br from-white to-emerald-200 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-6xl"
        >
          CourseZone
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
          className="mt-3 text-lg text-zinc-300 md:text-xl"
        >
          The Home of Coders — learn modern stacks with beautifully curated paths.
        </motion.p>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
          className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          role="region"
          aria-label="Course filters and sorting"
        >
          <div className="relative w-full sm:w-[420px]">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses (e.g., React, Python)"
              className="w-full rounded-2xl border border-zinc-700/60 bg-zinc-800/60 px-4 py-3 text-zinc-100 placeholder-zinc-400 shadow-inner outline-none ring-emerald-400/0 transition focus:border-zinc-600 focus:ring-2 focus:ring-emerald-400/40"
              aria-label="Search courses"
            />
            <FaCode className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 opacity-60" />
          </div>

          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-2xl border border-zinc-700/60 bg-zinc-800/60 px-3 py-3 text-zinc-100 shadow-inner outline-none ring-emerald-400/0 transition hover:border-zinc-600 focus:ring-2 focus:ring-emerald-400/40"
              aria-label="Sort courses"
            >
              <option value="title-asc">Sort: A → Z</option>
              <option value="title-desc">Sort: Z → A</option>
            </select>

            <button
              onClick={() => setDense((d) => !d)}
              className="rounded-2xl border border-zinc-700/60 bg-zinc-800/60 px-4 py-3 text-sm font-medium text-zinc-100 outline-none transition hover:border-zinc-600 hover:bg-zinc-800 focus:ring-2 focus:ring-emerald-400/40"
              aria-pressed={dense}
              aria-label="Toggle compact grid"
            >
              {dense ? "Comfort" : "Compact"}
            </button>
          </div>
        </motion.div>

        <div className="mt-4 text-sm text-zinc-400" aria-live="polite">
          Showing <span className="text-zinc-200">{filtered.length}</span> course{filtered.length === 1 ? "" : "s"}
        </div>
      </header>

      {/* Grid */}
      <main className="mx-auto max-w-6xl px-4 py-10">
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className={gridClass}
            initial={false}
          >
            {filtered.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />)
            )}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="mt-14 flex flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-zinc-800 p-4 text-2xl text-zinc-300">
              <FaServer />
            </div>
            <p className="text-zinc-300">No matches for “{query}”. Try a different keyword.</p>
          </div>
        )}
      </main>
    </div>
  );
}

function CourseCard({ course, index }) {
  const IconSlot = course?.icon ?? <FaCode />;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ delay: 0.02 * index, type: "spring", stiffness: 120, damping: 16 }}
      className="group relative"
    >
      {/* Glow ring */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-violet-500/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative h-full rounded-3xl border border-zinc-700/70 bg-zinc-800/60 p-5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md transition duration-300 hover:border-emerald-500/40 hover:shadow-[0_18px_40px_-12px_rgba(16,185,129,0.35)]">
        {/* Icon */}
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-700 to-zinc-900 text-3xl text-emerald-300 shadow-inner">
          {IconSlot}
        </div>

        {/* Title */}
        <h3 className="line-clamp-1 text-xl font-semibold tracking-tight text-zinc-100">
          {course?.title || "Untitled Course"}
        </h3>

        {/* Meta (optional placeholders that still look nice) */}
        <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
          {course?.subtitle || "Master core concepts with hands-on projects and modern best practices."}
        </p>

        {/* Footer actions */}
        <div className="mt-5 flex items-center gap-3">
          <Link
            prefetch={false}
            href={`/${course.id}`}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500/90 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          >
            Explore Course
          </Link>

          <Link
            prefetch={false}
            href={`/${course?.id}?view=syllabus`}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/70 bg-zinc-900/60 px-3 py-2 text-sm text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
            title="Preview syllabus"
          >
            <FaCloudDownloadAlt className="text-base opacity-80" />
            Syllabus
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
