"use client";

import { m } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

const skillLevels = [
  {
    id: "advanced",
    items: ["TypeScript", "Vue.js", "HTML", "CSS", "Astro", "Git", "GitHub/GitLab", "REST APIs"],
  },
  {
    id: "intermediate",
    items: ["JavaScript", "React", "React Native", "Node.js", "Bootstrap", "MongoDB", "MySQL", "Supabase"],
  },
  {
    id: "basicIntermediate",
    items: ["Swift", "Tailwind CSS", "Docker", "Postman", "Figma", "Scrum/Kanban", "IA aplicada"],
  },
  {
    id: "basic",
    items: ["Python", "Java", "SQL", "Laravel", "Next.js", "PostgreSQL", "SQLite", "Unity"],
  },
] as const;

export default function SkillsMatrix() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="px-6 py-20 md:py-24" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14"
        >
          <h2
            id="skills-heading"
            tabIndex={-1}
            className="mb-4 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl md:text-5xl"
          >
            {t("skills.title")}
          </h2>
          <p className="max-w-3xl text-sm text-stone-600 dark:text-stone-300 sm:text-lg">
            {t("skills.subtitle")}
          </p>
        </m.div>

        <div className="grid gap-4 md:grid-cols-2">
          {skillLevels.map((level, index) => (
            <m.article
              key={level.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="hover-card rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-black"
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                {t(`skills.level.${level.id}`)}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {level.items.map((skill) => (
                  <li
                    key={`${level.id}-${skill}`}
                    className="hover-badge rounded-full border border-stone-300 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 sm:text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
