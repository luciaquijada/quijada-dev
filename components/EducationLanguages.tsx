"use client";

import { m } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

const educationItems = ["ed1", "ed2"] as const;
const languageItems = ["es", "en", "fr"] as const;

export default function EducationLanguages() {
  const { t } = useLanguage();

  return (
    <section id="education" className="px-6 py-20 md:py-24" aria-labelledby="education-heading">
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14"
        >
          <h2
            id="education-heading"
            tabIndex={-1}
            className="mb-4 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl md:text-5xl"
          >
            {t("education.title")}
          </h2>
        </m.div>

        <div className="grid gap-6 md:grid-cols-2">
          <m.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hover-card rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-black"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t("education.block")}
            </h3>
            <ul className="space-y-4">
              {educationItems.map((item) => (
                <li key={item}>
                  <p className="text-base font-semibold text-stone-900 dark:text-stone-100">{t(`education.${item}.name`)}</p>
                  <p className="text-sm text-stone-600 dark:text-stone-300">{t(`education.${item}.meta`)}</p>
                </li>
              ))}
            </ul>
          </m.article>

          <m.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="hover-card rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-black"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              {t("languages.title")}
            </h3>
            <ul className="space-y-3">
              {languageItems.map((item) => (
                <li key={item} className="flex items-center justify-between gap-4 border-b border-stone-200 pb-3 last:border-b-0 dark:border-stone-800">
                  <span className="font-medium text-stone-900 dark:text-stone-100">{t(`languages.${item}.name`)}</span>
                  <span className="text-sm text-stone-600 dark:text-stone-300">{t(`languages.${item}.level`)}</span>
                </li>
              ))}
            </ul>
          </m.article>
        </div>
      </div>
    </section>
  );
}
