"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import type { Course } from "../types";
import { ProgressRing } from "./ProgressRing";

interface CourseCardProps {
  course: Course;
  onToggleTopic: (courseId: string, topicId: string) => void;
  onEditTopic: (courseId: string, topicId: string, name: string) => void;
  onDeleteTopic: (courseId: string, topicId: string) => void;
  onAddTopic: (courseId: string) => void;
}

export function CourseCard({
  course,
  onToggleTopic,
  onEditTopic,
  onDeleteTopic,
  onAddTopic
}: CourseCardProps) {
  const totalTopics = course.topics.length;
  const masteredTopics = course.topics.filter((topic) => topic.mastered).length;
  const progress = totalTopics === 0 ? 0 : (masteredTopics / totalTopics) * 100;

  const auraIntensity = useMemo(() => (progress / 100) * 0.6 + 0.2, [progress]);

  return (
    <motion.article
      layout
      className="relative overflow-hidden rounded-3xl border border-slate-700/40 bg-slate-900/60 p-6 transition-all hover:border-blue-400/50 hover:shadow-[0_0_35px_rgba(29,78,216,0.35)]"
    >
      <motion.div
        className="pointer-events-none absolute -inset-10 opacity-60"
        style={{
          background: `radial-gradient(circle at 20% -10%, rgba(29, 78, 216, ${auraIntensity}), transparent 55%)`
        }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative flex flex-col gap-4">
        <header className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-blue-300/70">Course</p>
            <h2 className="mt-1 text-2xl font-semibold gradient-text">
              {course.title}
            </h2>
            <p className="mt-1 text-sm uppercase tracking-[0.3em] text-pink-300/70">
              Level {Math.max(1, Math.floor(progress / 10) + 1)} · Shadow XP {Math.round(progress)}
            </p>
          </div>
          <ProgressRing progress={progress} />
        </header>
        <div className="rounded-2xl border border-slate-700/40 bg-slate-900/60 p-4 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Topics</p>
          {totalTopics === 0 ? (
            <p className="mt-4 text-sm text-slate-300/80">
              No topics yet. Summon knowledge by adding a new topic.
            </p>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {course.topics.map((topic) => (
                <li
                  key={topic.id}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-800/60 bg-slate-900/70 px-4 py-3 transition hover:border-blue-500/40"
                >
                  <label className="flex flex-1 items-center gap-3">
                    <input
                      type="checkbox"
                      className="h-5 w-5 cursor-pointer appearance-none rounded border border-slate-600 bg-slate-950 checked:border-transparent checked:bg-gradient-to-br checked:from-blue-500 checked:to-pink-500"
                      checked={topic.mastered}
                      onChange={() => onToggleTopic(course.id, topic.id)}
                    />
                    <span className="text-sm font-medium text-slate-100">
                      {topic.name}
                    </span>
                  </label>
                  <div className="flex items-center gap-2 opacity-0 transition group-hover:opacity-100">
                    <button
                      className="text-xs uppercase tracking-[0.25em] text-blue-300/80 hover:text-blue-300"
                      onClick={() => {
                        const name = prompt("Rename shadow topic", topic.name)?.trim();
                        if (name) {
                          onEditTopic(course.id, topic.id, name);
                        }
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="text-xs uppercase tracking-[0.25em] text-pink-300/80 hover:text-pink-300"
                      onClick={() => onDeleteTopic(course.id, topic.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <button
            className="mt-4 w-full rounded-xl border border-blue-500/40 bg-blue-500/10 py-2 text-xs uppercase tracking-[0.3em] text-blue-200 transition hover:bg-blue-500/20"
            onClick={() => onAddTopic(course.id)}
          >
            Add New Topic
          </button>
        </div>
      </div>
    </motion.article>
  );
}
