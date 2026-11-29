"use client";

import { m } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

const items = ["h1", "h2", "h3", "h4"] as const;

export default function Highlights() {
  const { t } = useLanguage();

  return (
    <section id="impact" className="bg-white px-6 py-20 dark:bg-black md:py-24" aria-labelledby="impact-heading">
      <div className="mx-auto max-w-6xl">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14"
        >
          <h2
            id="impact-heading"
            tabIndex={-1}
            className="mb-4 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl md:text-5xl"
          >
            {t("impact.title")}
          </h2>
          <p className="max-w-3xl text-sm text-stone-600 dark:text-stone-300 sm:text-lg">
            {t("impact.subtitle")}
          </p>
        </m.div>

        <ol className="grid gap-4 md:grid-cols-2">
          {items.map((item, index) => (
            <m.li
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="hover-card rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-black"
            >
              <h3 className="mb-2 text-lg font-semibold text-stone-900 dark:text-stone-100">{t(`impact.${item}.title`)}</h3>
              <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300 sm:text-base">
                {t(`impact.${item}.desc`)}
              </p>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
