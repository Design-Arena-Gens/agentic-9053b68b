"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Course } from "./types";
import { CourseCard } from "./components/CourseCard";
import { BeruAssistant } from "./components/BeruAssistant";
import { ParticleField } from "./components/ParticleField";

const STORAGE_KEY = "solo-learning-courses";

const defaultCourses: Course[] = [
  {
    id: "maths-101",
    title: "Maths 101",
    code: "MTH 101",
    topics: [
      { id: "limits", name: "Limits & Continuity", mastered: false },
      { id: "derivatives", name: "Derivatives Mechanics", mastered: false },
      { id: "integrals", name: "Definite & Indefinite Integrals", mastered: false },
      { id: "series", name: "Series Convergence", mastered: false },
      { id: "vectors", name: "Vector Calculus", mastered: false }
    ]
  },
  {
    id: "physics-101",
    title: "Physics 101",
    code: "PHY 101",
    topics: [
      { id: "kinematics", name: "Kinematics Foundations", mastered: false },
      { id: "dynamics", name: "Forces & Dynamics", mastered: false },
      { id: "work", name: "Work, Energy & Power", mastered: false },
      { id: "waves", name: "Waves & Oscillations", mastered: false }
    ]
  },
  {
    id: "physics-107",
    title: "Physics 107 (Practical)",
    code: "PHY 107",
    topics: [
      { id: "lab-safety", name: "Laboratory Safety Protocols", mastered: false },
      { id: "measurements", name: "Precision Measurements", mastered: false },
      { id: "projectile", name: "Projectile Lab", mastered: false },
      { id: "electricity", name: "Electric Circuits Lab", mastered: false }
    ]
  },
  {
    id: "gst-101",
    title: "GST 101 (Use of English)",
    code: "GST 101",
    topics: [
      { id: "comprehension", name: "Academic Comprehension", mastered: false },
      { id: "essay", name: "Essay Crafting", mastered: false },
      { id: "mechanics", name: "Grammar Mechanics", mastered: false },
      { id: "presentation", name: "Presentation Skills", mastered: false }
    ]
  },
  {
    id: "gst-111",
    title: "GST 111 (Use of Library)",
    code: "GST 111",
    topics: [
      { id: "catalogues", name: "Library Catalogues", mastered: false },
      { id: "research", name: "Research Strategies", mastered: false },
      { id: "citations", name: "Citation Styles", mastered: false }
    ]
  },
  {
    id: "cos-103",
    title: "COS 103 (Computer Hardware)",
    code: "COS 103",
    topics: [
      { id: "components", name: "Hardware Components", mastered: false },
      { id: "assembly", name: "PC Assembly", mastered: false },
      { id: "maintenance", name: "Maintenance Rituals", mastered: false },
      { id: "troubleshooting", name: "Troubleshooting Lab", mastered: false }
    ]
  },
  {
    id: "cos-101",
    title: "COS 101 (General Computer)",
    code: "COS 101",
    topics: [
      { id: "history", name: "History of Computing", mastered: false },
      { id: "os", name: "Operating Systems", mastered: false },
      { id: "networking", name: "Networking Concepts", mastered: false },
      { id: "software", name: "Productivity Software", mastered: false }
    ]
  },
  {
    id: "statistics",
    title: "Statistics",
    code: "STA 101",
    topics: [
      { id: "descriptive", name: "Descriptive Statistics", mastered: false },
      { id: "probability", name: "Probability Foundations", mastered: false },
      { id: "distribution", name: "Distributions & Theorems", mastered: false },
      { id: "inference", name: "Statistical Inference", mastered: false }
    ]
  }
];

const beruQuips = [
  "Arise, Cornelius! Another concept has fallen before your mastery!",
  "Your knowledge legion grows stronger. Onward, Shadow Monarch!",
  "The shadows whisper of your triumph. Keep forging ahead!",
  "A new skill crystal glows with power. Claim the next one!",
  "Your intellect eclipses the darkness. Continue the conquest!"
];

function createId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export default function Page() {
  const [courses, setCourses] = useState<Course[]>(defaultCourses);
  const [beruMessage, setBeruMessage] = useState<string | null>(null);
  const [levelBanner, setLevelBanner] = useState<string | null>(null);
  const [showCourseManager, setShowCourseManager] = useState(false);
  const bannerTimeout = useRef<number | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: Course[] = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setCourses(parsed);
        }
      } catch (error) {
        console.warn("Failed to parse saved courses", error);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    if (!beruMessage) return;
    const timeout = window.setTimeout(() => setBeruMessage(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [beruMessage]);

  useEffect(() => () => {
    if (bannerTimeout.current) {
      window.clearTimeout(bannerTimeout.current);
    }
  }, []);

  const totalTopics = courses.reduce((acc, course) => acc + course.topics.length, 0);
  const masteredTopics = courses.reduce(
    (acc, course) => acc + course.topics.filter((topic) => topic.mastered).length,
    0
  );
  const overallProgress = totalTopics === 0 ? 0 : (masteredTopics / totalTopics) * 100;

  const announceProgress = useCallback(
    (courseTitle: string, gain: number, total: number) => {
      setLevelBanner(
        `${courseTitle} +${Math.round(gain)}% Mastery · ${Math.round(total)}% Total`
      );
      const randomQuip = beruQuips[Math.floor(Math.random() * beruQuips.length)];
      setBeruMessage(randomQuip);
      if (bannerTimeout.current) {
        window.clearTimeout(bannerTimeout.current);
      }
      bannerTimeout.current = window.setTimeout(() => {
        setLevelBanner(null);
        bannerTimeout.current = null;
      }, 2200);
    },
    []
  );

  const handleToggleTopic = useCallback(
    (courseId: string, topicId: string) => {
      setCourses((prev) => {
        const updated = prev.map((course) => {
          if (course.id !== courseId) return course;
          const updatedTopics = course.topics.map((topic) =>
            topic.id === topicId ? { ...topic, mastered: !topic.mastered } : topic
          );
          const before = course.topics.filter((topic) => topic.mastered).length;
          const after = updatedTopics.filter((topic) => topic.mastered).length;
          const diff = after - before;
          if (diff > 0) {
            const gain = (diff / updatedTopics.length) * 100;
            const total = (after / updatedTopics.length) * 100;
            announceProgress(course.title, gain, total);
          }
          return { ...course, topics: updatedTopics };
        });
        return updated;
      });
    },
    [announceProgress]
  );

  const handleEditTopic = useCallback((courseId: string, topicId: string, name: string) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? {
              ...course,
              topics: course.topics.map((topic) =>
                topic.id === topicId ? { ...topic, name } : topic
              )
            }
          : course
      )
    );
  }, []);

  const handleDeleteTopic = useCallback((courseId: string, topicId: string) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? { ...course, topics: course.topics.filter((topic) => topic.id !== topicId) }
          : course
      )
    );
  }, []);

  const handleAddTopic = useCallback((courseId: string) => {
    const topicName = prompt("Name your new knowledge shard")?.trim();
    if (!topicName) return;
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? {
              ...course,
              topics: [...course.topics, { id: createId("topic"), name: topicName, mastered: false }]
            }
          : course
      )
    );
  }, []);

  const handleAddCourse = useCallback((event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = (formData.get("title") as string)?.trim();
    const code = (formData.get("code") as string)?.trim();
    if (!title || !code) return;
    setCourses((prev) => [
      ...prev,
      {
        id: createId("course"),
        title,
        code,
        topics: []
      }
    ]);
    event.currentTarget.reset();
  }, []);

  const handleRenameCourse = useCallback((courseId: string) => {
    const title = prompt("Rename course")?.trim();
    if (!title) return;
    setCourses((prev) =>
      prev.map((course) => (course.id === courseId ? { ...course, title } : course))
    );
  }, []);

  const handleDeleteCourse = useCallback((courseId: string) => {
    if (!confirm("Remove this course from your legion?")) return;
    setCourses((prev) => prev.filter((course) => course.id !== courseId));
  }, []);

  const courseStats = useMemo(
    () =>
      courses.map((course) => {
        const total = course.topics.length;
        const mastered = course.topics.filter((topic) => topic.mastered).length;
        return {
          id: course.id,
          title: course.title,
          progress: total === 0 ? 0 : Math.round((mastered / total) * 100)
        };
      }),
    [courses]
  );

  return (
    <main className="relative min-h-screen overflow-hidden pb-24">
      <ParticleField />
      <div className="absolute inset-0 opacity-40" style={{
        background:
          "radial-gradient(circle at 80% 10%, rgba(236, 72, 153, 0.25), transparent 45%)"
      }} />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-20 pt-16">
        <header className="flex flex-col gap-6 rounded-3xl border border-blue-500/20 bg-slate-900/70 p-8 shadow-[0_0_45px_rgba(29,78,216,0.35)] backdrop-blur">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.5em] text-blue-300/70">Cornelius · Level 100 Shadow Monarch</p>
              <h1 className="mt-2 text-4xl font-semibold gradient-text md:text-5xl">
                Solo Learning Command Nexus
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-300/90">
                Shape your academic legion with mastery tracking, RPG-inspired progression, and
                Beru&apos;s unwavering loyalty. Every concept conquered fuels your ascendancy.
              </p>
            </div>
            <motion.div
              className="flex items-center gap-3 rounded-2xl border border-pink-500/30 bg-pink-500/10 px-6 py-4"
              animate={{
                boxShadow: [
                  "0 0 0 rgba(236, 72, 153, 0)",
                  "0 0 35px rgba(236, 72, 153, 0.35)",
                  "0 0 0 rgba(236, 72, 153, 0)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-pink-200/70">Overall Mastery</p>
                <p className="text-3xl font-semibold text-pink-200">
                  {overallProgress.toFixed(1)}%
                </p>
              </div>
            </motion.div>
          </div>
          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-blue-200/70">
            {courseStats.map((stat) => (
              <span
                key={stat.id}
                className="rounded-full border border-blue-500/40 px-4 py-2"
              >
                {stat.title}: {stat.progress}%
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              className="rounded-xl border border-blue-500/40 bg-blue-500/15 px-4 py-2 text-xs uppercase tracking-[0.35em] text-blue-100 transition hover:bg-blue-500/25"
              onClick={() => setShowCourseManager(true)}
            >
              Manage Course Codex
            </button>
            <p className="text-xs text-slate-400">
              Progress persists locally · Summon new courses & topics anytime
            </p>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onToggleTopic={handleToggleTopic}
              onEditTopic={handleEditTopic}
              onDeleteTopic={handleDeleteTopic}
              onAddTopic={handleAddTopic}
            />
          ))}
        </section>
      </div>

      <AnimatePresence>
        {levelBanner && (
          <motion.div
            key="level-banner"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none fixed top-10 left-1/2 z-40 -translate-x-1/2 rounded-full border border-blue-400/50 bg-blue-500/20 px-8 py-3 text-sm uppercase tracking-[0.45em] text-blue-100 shadow-[0_0_35px_rgba(29,78,216,0.45)]"
          >
            {levelBanner}
          </motion.div>
        )}
      </AnimatePresence>

      <BeruAssistant message={beruMessage} onDismiss={() => setBeruMessage(null)} />

      <AnimatePresence>
        {showCourseManager && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-3xl rounded-3xl border border-slate-700/60 bg-slate-900/90 p-8 shadow-[0_0_55px_rgba(236,72,153,0.35)]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-blue-300/70">
                    Course Codex
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold gradient-text">
                    Summon & Refine Curriculum
                  </h2>
                  <p className="mt-2 text-sm text-slate-300/80">
                    Add new courses, rename existing ones, or dismiss courses you no longer
                    pursue. Topics can be forged directly from each course card.
                  </p>
                </div>
                <button
                  className="text-xs uppercase tracking-[0.3em] text-slate-400 transition hover:text-slate-200"
                  onClick={() => setShowCourseManager(false)}
                >
                  Close
                </button>
              </div>

              <div className="mt-6 grid gap-4 max-h-[40vh] overflow-y-auto pr-2">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="flex flex-col gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/50 p-4"
                  >
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-blue-200/70">
                          {course.code}
                        </p>
                        <p className="text-lg font-medium text-slate-100">{course.title}</p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          className="rounded-lg border border-blue-400/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-blue-200 transition hover:bg-blue-500/10"
                          onClick={() => handleRenameCourse(course.id)}
                        >
                          Rename
                        </button>
                        <button
                          className="rounded-lg border border-pink-400/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-pink-200 transition hover:bg-pink-500/10"
                          onClick={() => handleDeleteCourse(course.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400">
                      {course.topics.length} topics ·{" "}
                      {course.topics.filter((topic) => topic.mastered).length} mastered
                    </p>
                  </div>
                ))}
              </div>

              <form
                className="mt-6 grid gap-4 rounded-2xl border border-blue-500/30 bg-blue-500/5 p-4"
                onSubmit={handleAddCourse}
              >
                <p className="text-xs uppercase tracking-[0.35em] text-blue-200/70">
                  Add New Course
                </p>
                <div className="grid gap-3 md:grid-cols-[1.2fr_0.8fr] md:gap-4">
                  <input
                    name="title"
                    placeholder="Course title"
                    required
                    className="rounded-xl border border-blue-500/40 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-pink-400/60"
                  />
                  <input
                    name="code"
                    placeholder="Course code"
                    required
                    className="rounded-xl border border-blue-500/40 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-pink-400/60"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl border border-blue-500/40 bg-blue-500/20 py-3 text-xs uppercase tracking-[0.3em] text-blue-100 transition hover:bg-blue-500/30"
                >
                  Summon Course
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
