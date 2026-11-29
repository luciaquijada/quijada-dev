"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "es" | "en";

const es = {
  // Navbar
  "nav.home": "Inicio",
  "nav.about": "Sobre mí",
  "nav.projects": "Proyectos",
  "nav.contact": "Contacto",
  "nav.cta": "Hablemos",
  "nav.ariaLabel": "Principal",
  "nav.menuOpen": "Abrir menú",
  "nav.menuClose": "Cerrar menú",
  "nav.menuLabel": "Menú de navegación",
  "theme.switch": "Modo oscuro",
  "a11y.skip": "Saltar al contenido principal",
  "a11y.link": "Accesibilidad",
  "a11y.newWindow": "se abre en una pestaña nueva",
  "a11y.docTitle": "Declaración de accesibilidad | Lucía Quijada",
  "a11y.back": "Volver al inicio",
  "a11y.title": "Declaración de accesibilidad",
  "a11y.intro":
    "Lucía Quijada se compromete a que este portafolio sea accesible para el mayor número de personas posible, incluidas las que usan teclado, lectores de pantalla, ampliación de texto o modos de alto contraste.",
  "a11y.conformanceTitle": "Conformidad WCAG 2.1 AA",
  "a11y.conformanceBody":
    "Este sitio aspira a cumplir las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1, nivel AA. La última revisión de accesibilidad se realizó el 17 de septiembre de 2026.",
  "a11y.measuresTitle": "Medidas adoptadas",
  "a11y.measure.semantic":
    "Estructura semántica con landmarks (cabecera, navegación, contenido principal y pie), encabezados jerárquicos y listas.",
  "a11y.measure.skip": "Enlace para saltar al contenido principal y orden de foco coherente.",
  "a11y.measure.keyboard": "Toda la funcionalidad está disponible con teclado y el foco es visible.",
  "a11y.measure.menu":
    "El menú móvil se comporta como un diálogo: Escape lo cierra, el foco queda atrapado entre la barra y el menú, y se restaura al botón.",
  "a11y.measure.contrast":
    "Contraste de texto de al menos 4,5:1 y de componentes de interfaz de al menos 3:1.",
  "a11y.measure.lang":
    "Idioma de la página indicado en el atributo lang y actualizado al cambiar entre español e inglés.",
  "a11y.measure.motion":
    "Las animaciones respetan prefers-reduced-motion y el cursor personalizado se desactiva en ese caso, en punteros táctiles y en modo de contraste forzado.",
  "a11y.measure.external": "Los enlaces externos indican que se abren en una pestaña nueva.",
  "a11y.limitationsTitle": "Limitaciones conocidas",
  "a11y.limitationsIntro": "Pueden persistir las siguientes limitaciones:",
  "a11y.limitation.thirdParty":
    "Los sitios de terceros enlazados (por ejemplo Sharks, LinkedIn o GitHub) tienen su propia accesibilidad, fuera del control de este portafolio.",
  "a11y.limitation.cursor":
    "El cursor personalizado es un refuerzo visual opcional para punteros precisos; el cursor nativo permanece disponible cuando el movimiento reducido, el contraste forzado o un puntero grueso están activos.",
  "a11y.compatTitle": "Compatibilidad",
  "a11y.compatBody":
    "El sitio está pensado para la última versión estable de Chrome, Firefox, Safari y Edge, junto con VoiceOver, NVDA o JAWS. Si encuentras un obstáculo en otro entorno, avísame.",
  "a11y.contactTitle": "Contacto sobre accesibilidad",
  "a11y.contactBody":
    "Si detectas una barrera, un error o necesitas el contenido en otro formato, escríbeme. Responderé lo antes posible.",
  "a11y.contactCta": "Enviar un correo sobre accesibilidad",
  "a11y.reviewTitle": "Fecha de revisión",
  "a11y.reviewBody":
    "Esta declaración se revisó el 17 de septiembre de 2026 y se actualizará cuando cambie el contenido o se identifiquen nuevas incidencias.",

  // Hero
  "hero.greeting": "Hola, soy",
  "hero.roles.fullstack": "Desarrolladora Frontend",
  "hero.roles.webMobile": "Vue.js · TypeScript · APIs",
  "hero.roles.game": "IA aplicada al desarrollo",
  "hero.roles.mobileSecondary": "Web y móvil",
  "hero.roles.mobileGame": "Juegos",
  "hero.description.mobile": "Frontend Developer con experiencia en Vue.js, TypeScript e integración de APIs.",
  "hero.description.desktop":
    "Desarrolladora frontend especializada en construir interfaces web modernas, accesibles y eficientes con Vue.js y TypeScript. Tengo experiencia optimizando aplicaciones e integrando APIs para convertir ideas en productos digitales funcionales, y continúo creciendo en desarrollo multiplataforma e inteligencia artificial aplicada.",
  "hero.cta.projects": "Proyectos",
  "hero.cta.contact": "Contacto",
  "hero.cta.cv": "Descargar CV",
  "hero.scroll": "Scroll",

  // About
  "about.title": "Sobre mí",
  "about.p1":
    "Hola, soy Lucía Quijada, desarrolladora frontend y de aplicaciones web/móviles. Actualmente aplico mi visión en Bisite Research Group, explorando cómo la tecnología puede mejorar la forma en que aprendemos y nos comunicamos. Siempre me ha fascinado cómo una sola línea de código puede cambiar por completo la interacción, transformando ideas en experiencias que funcionan bien y se ven aún mejor.",
  "about.p2":
    "Lo que define mi perfil es la mezcla de criterio técnico y sensibilidad creativa. Busco un equilibrio entre mi lado organizado —estructurar trabajo y lógica— y el lado creativo que necesita espacio para la improvisación visual. Estoy convencida de que entender a las personas es tan importante como entender un buen sistema.",
  "about.p3":
    "Soy naturalmente curiosa y me apasiona combinar creatividad y tecnología para construir productos con sentido que conecten de verdad con las personas. También disfruto convertir una idea en diseño web y en identidad visual, creando propuestas de interfaces y logos coherentes con cada proyecto.",
  "about.technologies": "Tecnologías",
  "about.skillsHint": "Consulta las tecnologías por nivel justo debajo para ver en qué stack aporto más valor.",
  "about.timelineTitle": "Experiencia",

  // Skills
  "skills.title": "Stack técnico por nivel",
  "skills.subtitle":
    "Resumen de tecnologías y herramientas que uso actualmente, priorizadas por nivel de dominio y experiencia aplicada.",
  "skills.level.advanced": "Nivel avanzado",
  "skills.level.intermediate": "Nivel intermedio",
  "skills.level.basicIntermediate": "Nivel básico-intermedio",
  "skills.level.basic": "Nivel básico",

  // Impact
  "impact.title": "Experiencia destacada",
  "impact.subtitle":
    "Áreas donde he generado impacto técnico y de producto en proyectos reales.",
  "impact.h1.title": "Interfaces responsive con foco en usabilidad",
  "impact.h1.desc":
    "Diseño y desarrollo de interfaces claras y consistentes, adaptadas a distintos dispositivos y orientadas a una experiencia de usuario fluida.",
  "impact.h2.title": "Integración de APIs para ampliar producto",
  "impact.h2.desc":
    "Conecto frontends con servicios externos e internos para habilitar nuevas funcionalidades y mejorar los flujos de trabajo.",
  "impact.h3.title": "Calidad visual y mantenibilidad",
  "impact.h3.desc":
    "Aplico criterios de consistencia visual y estructura de código para facilitar evolución del producto y trabajo en equipo.",
  "impact.h4.title": "Exploración en IA y dataspaces",
  "impact.h4.desc":
    "Participo en iniciativas orientadas a IA aplicada y espacios de datos, evaluando su impacto en soluciones web prácticas.",

  // Timeline items
  "timeline.frontend.title": "Desarrolladora Frontend",
  "timeline.frontend.company": "Bisite Research Group",
  "timeline.frontend.period": "2024 - Actualidad",
  "timeline.frontend.description":
    "Desarrollo de interfaces web dinámicas, responsive y optimizadas con Vue.js, TypeScript y Bootstrap. Integración de APIs y aprendizaje continuo en IA y dataspaces.",
  "timeline.junior.title": "Desarrolladora Web Junior",
  "timeline.junior.company": "FGUSAL",
  "timeline.junior.period": "2023 - 2023",
  "timeline.junior.description":
    "Desarrollo y optimización del diseño de páginas web. Implementación de soluciones con Laravel y Bootstrap, garantizando escalabilidad y consistencia visual.",

  // Projects
  "projects.title": "Proyectos",
  "projects.subtitle.mobile": "Mi trabajo reciente.",
  "projects.subtitle.desktop":
    "Una selección de mi trabajo más reciente. Cada proyecto es una oportunidad para explorar nuevas tecnologías y resolver problemas de forma creativa.",
  "projects.sharks.name": "Sharks",
  "projects.sharks.category": "Un tiburón para todo tu océano",
  "projects.sharks.description.mobile":
    "Todo lo que abres cada mañana, en una ventana: tus proyectos, terminales, horas y focus, sin configurar nada. Un clic y a seguir nadando.",
  "projects.sharks.description.desktop":
    "Todo lo que abres cada mañana, en una sola ventana. Sharks reúne tus proyectos, terminales, horas y focus sin configurar nada: encuentra solo cómo arrancar cada proyecto, abre una terminal por servicio, cuenta las horas sin cronómetro y trae un pomodoro integrado. Tus datos no salen de tu equipo. Próximamente para Windows y macOS.",
  "projects.sharks.tag.terminals": "Multi-terminal",
  "projects.sharks.tag.time": "Time tracking automático",
  "projects.sharks.tag.focus": "Modo focus · Pomodoro",
  "projects.sharks.tag.local": "Local-first",
  "projects.sharks.tag.vault": "Bóveda cifrada AES-256",
  "projects.sharks.visit": "Ver proyecto",
  "projects.frontendApis.name": "Frontend con APIs",
  "projects.frontendApis.category": "Vue.js + TypeScript",
  "projects.frontendApis.description.mobile":
    "Interfaz frontend centrada en rendimiento, tipado sólido e integración de servicios REST.",
  "projects.frontendApis.description.desktop":
    "Proyecto frontend orientado a escalabilidad y mantenibilidad, con arquitectura modular, consumo de APIs REST y una base sólida en TypeScript para reducir errores en desarrollo.",
  "projects.frontendApis.tag.vue": "Vue.js",
  "projects.frontendApis.tag.typescript": "TypeScript",
  "projects.frontendApis.tag.api": "Integración APIs",
  "projects.frontendApis.tag.responsive": "Diseño responsive",
  "projects.frontendApis.visit": "Ver repositorio",
  "projects.fgusalWeb.name": "Web institucional FGUSAL",
  "projects.fgusalWeb.category": "Laravel + Bootstrap",
  "projects.fgusalWeb.description.mobile":
    "Desarrollo y mejora de páginas institucionales manteniendo coherencia visual y calidad técnica.",
  "projects.fgusalWeb.description.desktop":
    "Implementación de mejoras en páginas web institucionales con Laravel y Bootstrap, cuidando estructura visual, mantenibilidad y consistencia con la identidad corporativa.",
  "projects.fgusalWeb.tag.laravel": "Laravel",
  "projects.fgusalWeb.tag.bootstrap": "Bootstrap",
  "projects.fgusalWeb.tag.ui": "Consistencia UI",
  "projects.fgusalWeb.tag.performance": "Optimización",
  "projects.fgusalWeb.visit": "Ver perfil",
  "projects.mobileLab.name": "Mobile Lab",
  "projects.mobileLab.category": "React Native + Supabase",
  "projects.mobileLab.description.mobile":
    "Exploración de producto móvil con foco en UX y arquitectura lista para evolucionar.",
  "projects.mobileLab.description.desktop":
    "Laboratorio de desarrollo móvil orientado a validar ideas rápidas con React Native y Supabase, iterando en experiencia de usuario y velocidad de entrega.",
  "projects.mobileLab.tag.reactnative": "React Native",
  "projects.mobileLab.tag.supabase": "Supabase",
  "projects.mobileLab.tag.ux": "UX",
  "projects.mobileLab.tag.experimentation": "Experimentación",
  "projects.mobileLab.visit": "Ver repositorio",

  // Footer
  "footer.title.line1": "¿Tienes un proyecto",
  "footer.title.line2": "en mente?",
  "footer.subtitle":
    "Siempre estoy abierta a nuevas oportunidades y colaboraciones interesantes. Escríbeme sin problema.",
  "footer.cta": "Hablemos",
  "footer.cv": "Descargar CV",
  "footer.rights": "Todos los derechos reservados.",
  "footer.location": "Extremadura, España",

  // Education & Languages
  "education.title": "Educación e idiomas",
  "education.block": "Formación",
  "education.ed1.name": "Desarrollo de Aplicaciones Multiplataforma",
  "education.ed1.meta": "Colegio Santísima Trinidad · 2021 - 2023",
  "education.ed2.name": "Bachillerato en Ciencias Tecnológicas",
  "education.ed2.meta": "I.E.S Gabriel y Galán · 2019 - 2021",
  "languages.title": "Idiomas",
  "languages.es.name": "Español",
  "languages.es.level": "Nativo",
  "languages.en.name": "Inglés",
  "languages.en.level": "Bueno",
  "languages.fr.name": "Francés",
  "languages.fr.level": "Bueno",

  // Game (Modo Juego)
  "game.toggle.enter": "Modo Juego",
  "game.toggle.exit": "Salir del Modo Juego",
  "game.hint": "Pulsa para volar",
  "game.retry": "Pulsa para reintentar",
  "game.best": "Mejor",
  "game.level": "Nivel",
  "game.star": "Superestrella",
  "game.assist": "Asistencia",
  "game.sound": "Sonido",
} as const;

export type TranslationKey = keyof typeof es;

const en: Record<TranslationKey, string> = {
  // Navbar
  "nav.home": "Home",
  "nav.about": "About",
  "nav.projects": "Projects",
  "nav.contact": "Contact",
  "nav.cta": "Let's talk",
  "nav.ariaLabel": "Main",
  "nav.menuOpen": "Open menu",
  "nav.menuClose": "Close menu",
  "nav.menuLabel": "Navigation menu",
  "theme.switch": "Dark mode",
  "a11y.skip": "Skip to main content",
  "a11y.link": "Accessibility",
  "a11y.newWindow": "opens in a new tab",
  "a11y.docTitle": "Accessibility statement | Lucía Quijada",
  "a11y.back": "Back to home",
  "a11y.title": "Accessibility statement",
  "a11y.intro":
    "Lucía Quijada is committed to making this portfolio usable by as many people as possible, including people who use a keyboard, a screen reader, text zoom, or high-contrast modes.",
  "a11y.conformanceTitle": "WCAG 2.1 AA conformance",
  "a11y.conformanceBody":
    "This site is designed to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. The latest accessibility review was completed on 17 September 2026.",
  "a11y.measuresTitle": "Accessibility measures",
  "a11y.measure.semantic":
    "Semantic structure with landmarks (banner, navigation, main, contentinfo), heading hierarchy, and lists.",
  "a11y.measure.skip": "A skip link to the main content and a logical focus order.",
  "a11y.measure.keyboard": "All functionality is available from the keyboard, with a visible focus indicator.",
  "a11y.measure.menu":
    "The mobile menu behaves as a dialog: Escape closes it, focus is trapped between the bar and the menu, and focus returns to the toggle.",
  "a11y.measure.contrast":
    "Text contrast of at least 4.5:1 and user-interface contrast of at least 3:1.",
  "a11y.measure.lang":
    "The page language is set on the lang attribute and updates when switching between Spanish and English.",
  "a11y.measure.motion":
    "Animations respect prefers-reduced-motion. The custom cursor is disabled in that case, on touch pointers, and in forced-colors mode.",
  "a11y.measure.external": "External links announce that they open in a new tab.",
  "a11y.limitationsTitle": "Known limitations",
  "a11y.limitationsIntro": "The following limitations may remain:",
  "a11y.limitation.thirdParty":
    "Third-party sites linked from this portfolio (such as Sharks, LinkedIn, or GitHub) have their own accessibility, which is outside this site’s control.",
  "a11y.limitation.cursor":
    "The custom cursor is an optional visual enhancement for fine pointers. The native cursor remains available when reduced motion, forced colors, or a coarse pointer is active.",
  "a11y.compatTitle": "Compatibility",
  "a11y.compatBody":
    "The site is intended to work with the latest stable versions of Chrome, Firefox, Safari, and Edge, together with VoiceOver, NVDA, or JAWS. If you hit a barrier in another environment, please let me know.",
  "a11y.contactTitle": "Accessibility contact",
  "a11y.contactBody":
    "If you find a barrier, a bug, or need the content in another format, email me. I will reply as soon as I can.",
  "a11y.contactCta": "Email about accessibility",
  "a11y.reviewTitle": "Review date",
  "a11y.reviewBody":
    "This statement was reviewed on 17 September 2026 and will be updated when the content changes or new issues are identified.",

  // Hero
  "hero.greeting": "Hi, I'm",
  "hero.roles.fullstack": "Frontend Developer",
  "hero.roles.webMobile": "Vue.js · TypeScript · APIs",
  "hero.roles.game": "Applied AI in development",
  "hero.roles.mobileSecondary": "Web & Mobile",
  "hero.roles.mobileGame": "Games",
  "hero.description.mobile": "Frontend Developer with hands-on experience in Vue.js, TypeScript and API integrations.",
  "hero.description.desktop":
    "Frontend developer specialized in building modern, accessible, and efficient web interfaces with Vue.js and TypeScript. I have experience optimizing applications and integrating APIs to turn ideas into functional digital products, while continuing to grow in multiplatform development and applied AI.",
  "hero.cta.projects": "Projects",
  "hero.cta.contact": "Contact",
  "hero.cta.cv": "Download CV",
  "hero.scroll": "Scroll",

  // About
  "about.title": "About me",
  "about.p1":
    "Hi, I'm Lucía Quijada, a frontend and web/mobile application developer. I currently apply my vision at the Bisite Research Group, exploring how technology can improve the way we learn and communicate. I've always been fascinated by how a single line of code can completely change the user interaction, transforming ideas into experiences that work well and look even better.",
  "about.p2":
    "What defines my profile is the blend of technical judgment and creative sensitivity. I strive for a balance between the organized side of me—structuring work and logic—and the creative side that needs space for visual improvisation. I'm convinced that understanding people is just as important as understanding a good system.",
  "about.p3":
    "I'm naturally curious and passionate about combining creativity and technology to build meaningful products that truly connect with people. I also enjoy turning an idea into web design and visual identity, creating interface and logo proposals aligned with each project.",
  "about.technologies": "Technologies",
  "about.skillsHint": "Check the technology levels below to quickly see where I can deliver the most value.",
  "about.timelineTitle": "Experience",

  // Skills
  "skills.title": "Technical stack by level",
  "skills.subtitle":
    "Overview of the technologies and tools I currently use, prioritized by proficiency and real-world experience.",
  "skills.level.advanced": "Advanced",
  "skills.level.intermediate": "Intermediate",
  "skills.level.basicIntermediate": "Basic-intermediate",
  "skills.level.basic": "Basic",

  // Impact
  "impact.title": "Highlighted experience",
  "impact.subtitle":
    "Areas where I have delivered technical and product impact in real projects.",
  "impact.h1.title": "Responsive interfaces with usability focus",
  "impact.h1.desc":
    "I design and build clear, consistent interfaces adapted to different devices and aimed at smooth user journeys.",
  "impact.h2.title": "API integration to extend product capabilities",
  "impact.h2.desc":
    "I connect frontends with internal and external services to unlock new features and improve workflows.",
  "impact.h3.title": "Visual quality and maintainability",
  "impact.h3.desc":
    "I apply visual consistency and clean code structure standards that make products easier to evolve in teams.",
  "impact.h4.title": "Applied AI and dataspaces exploration",
  "impact.h4.desc":
    "I contribute to initiatives around applied AI and dataspaces, assessing their value in practical web solutions.",

  // Timeline items
  "timeline.frontend.title": "Frontend Developer",
  "timeline.frontend.company": "Bisite Research Group",
  "timeline.frontend.period": "2024 - Present",
  "timeline.frontend.description":
    "Development of dynamic, responsive, and optimized web interfaces with Vue.js, TypeScript, and Bootstrap. API integration and continuous learning in AI and dataspaces.",
  "timeline.junior.title": "Junior Web Developer",
  "timeline.junior.company": "FGUSAL",
  "timeline.junior.period": "2023 - 2023",
  "timeline.junior.description":
    "Development and optimization of web page design. Implementation of solutions with Laravel and Bootstrap, ensuring scalability and visual consistency.",

  // Projects
  "projects.title": "Projects",
  "projects.subtitle.mobile": "My recent work.",
  "projects.subtitle.desktop":
    "A selection of my most recent work. Each project is an opportunity to explore new technologies and solve problems creatively.",
  "projects.sharks.name": "Sharks",
  "projects.sharks.category": "One shark for your whole ocean",
  "projects.sharks.description.mobile":
    "Everything you open every morning, in one window: your projects, terminals, hours and focus, with zero setup. One click and keep swimming.",
  "projects.sharks.description.desktop":
    "Everything you open every morning, in a single window. Sharks brings together your projects, terminals, hours and focus with zero setup: it finds how to start each project on its own, opens one terminal per service, tracks your hours without a stopwatch and includes a built-in pomodoro. Your data never leaves your machine. Coming soon for Windows and macOS.",
  "projects.sharks.tag.terminals": "Multi-terminal",
  "projects.sharks.tag.time": "Automatic time tracking",
  "projects.sharks.tag.focus": "Focus mode · Pomodoro",
  "projects.sharks.tag.local": "Local-first",
  "projects.sharks.tag.vault": "AES-256 encrypted vault",
  "projects.sharks.visit": "View project",
  "projects.frontendApis.name": "Frontend with APIs",
  "projects.frontendApis.category": "Vue.js + TypeScript",
  "projects.frontendApis.description.mobile":
    "Frontend interface focused on performance, strong typing, and REST service integration.",
  "projects.frontendApis.description.desktop":
    "Frontend project designed for scalability and maintainability, with modular architecture, REST API consumption, and a robust TypeScript foundation to reduce development errors.",
  "projects.frontendApis.tag.vue": "Vue.js",
  "projects.frontendApis.tag.typescript": "TypeScript",
  "projects.frontendApis.tag.api": "API integration",
  "projects.frontendApis.tag.responsive": "Responsive design",
  "projects.frontendApis.visit": "View repository",
  "projects.fgusalWeb.name": "FGUSAL institutional web",
  "projects.fgusalWeb.category": "Laravel + Bootstrap",
  "projects.fgusalWeb.description.mobile":
    "Development and enhancement of institutional pages with visual consistency and technical quality.",
  "projects.fgusalWeb.description.desktop":
    "Implemented improvements for institutional websites with Laravel and Bootstrap, ensuring visual structure, maintainability, and consistency with corporate identity.",
  "projects.fgusalWeb.tag.laravel": "Laravel",
  "projects.fgusalWeb.tag.bootstrap": "Bootstrap",
  "projects.fgusalWeb.tag.ui": "UI consistency",
  "projects.fgusalWeb.tag.performance": "Optimization",
  "projects.fgusalWeb.visit": "View profile",
  "projects.mobileLab.name": "Mobile Lab",
  "projects.mobileLab.category": "React Native + Supabase",
  "projects.mobileLab.description.mobile":
    "Mobile product exploration focused on UX and architecture ready to grow.",
  "projects.mobileLab.description.desktop":
    "Mobile development lab to validate ideas quickly with React Native and Supabase, iterating on user experience and delivery speed.",
  "projects.mobileLab.tag.reactnative": "React Native",
  "projects.mobileLab.tag.supabase": "Supabase",
  "projects.mobileLab.tag.ux": "UX",
  "projects.mobileLab.tag.experimentation": "Experimentation",
  "projects.mobileLab.visit": "View repository",

  // Footer
  "footer.title.line1": "Have a project",
  "footer.title.line2": "in mind?",
  "footer.subtitle": "I'm always open to new opportunities and interesting collaborations. Feel free to reach out.",
  "footer.cta": "Let's talk",
  "footer.cv": "Download CV",
  "footer.rights": "All rights reserved.",
  "footer.location": "Extremadura, Spain",

  // Education & Languages
  "education.title": "Education & languages",
  "education.block": "Education",
  "education.ed1.name": "Multiplatform Application Development",
  "education.ed1.meta": "Colegio Santísima Trinidad · 2021 - 2023",
  "education.ed2.name": "High School in Technological Sciences",
  "education.ed2.meta": "I.E.S Gabriel y Galán · 2019 - 2021",
  "languages.title": "Languages",
  "languages.es.name": "Spanish",
  "languages.es.level": "Native",
  "languages.en.name": "English",
  "languages.en.level": "Good",
  "languages.fr.name": "French",
  "languages.fr.level": "Good",

  // Game (Game Mode)
  "game.toggle.enter": "Game Mode",
  "game.toggle.exit": "Exit Game Mode",
  "game.hint": "Tap to fly",
  "game.retry": "Tap to retry",
  "game.best": "Best",
  "game.level": "Level",
  "game.star": "Super star",
  "game.assist": "Assist",
  "game.sound": "Sound",
};

const translations = { es, en } as const;

type LanguageContextValue = {
  language: Language;
  setLanguage: React.Dispatch<React.SetStateAction<Language>>;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "es" || stored === "en") setLanguage(stored);
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // ignore
    }
    document.documentElement.lang = language;
  }, [hydrated, language]);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((prev) => (prev === "es" ? "en" : "es")),
      t: (key) => translations[language][key],
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}

