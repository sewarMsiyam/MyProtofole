"use client";

import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { SiOdoo, SiPython, SiPostgresql, SiNextdotjs, SiOpenai, SiGithubcopilot } from "react-icons/si";
import { FaReact, FaVuejs } from "react-icons/fa";
import { TbApi, TbFileTypeXml, TbCode, TbSparkles, TbBuildingFactory2 } from "react-icons/tb";
import SectionHeading from "@/components/SectionHeading";

const areas = [
  {
    icon: <TbBuildingFactory2 />,
    title: "Odoo ERP Development",
    badge: "Main focus",
    summary:
      "I build, customize and extend Odoo so it fits how a company really works, from analyzing requirements to delivery and user training.",
    points: [
      "Customizing Odoo to fit the company's workflows",
      "Building new modules and features",
      "Turning department requirements into technical solutions",
      "Fixing issues and improving system performance",
      "Building reports and dashboards, and connecting systems",
      "Database management and integration with other systems",
      "User support and training",
    ],
    stack: [
      { icon: <SiOdoo />, name: "Odoo" },
      { icon: <SiPython />, name: "Python" },
      { icon: <SiPostgresql />, name: "PostgreSQL" },
      { icon: <TbFileTypeXml />, name: "XML / QWeb" },
      { icon: <TbApi />, name: "APIs & Integrations" },
    ],
    featured: true,
  },
  {
    icon: <TbCode />,
    title: "Full Stack & Front-end",
    summary:
      "Fast, accessible and pixel-perfect web apps, from the UI down to the APIs that power them.",
    points: [
      "Responsive interfaces with React, Next.js and Vue/Nuxt",
      "Full stack features: APIs, databases, auth and dashboards",
      "Clean, reusable component systems",
      "Performance, SEO and accessibility best practices",
    ],
    stack: [
      { icon: <FaReact />, name: "React" },
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <FaVuejs />, name: "Vue / Nuxt" },
      { icon: <TbApi />, name: "APIs" },
    ],
  },
  {
    icon: <TbSparkles />,
    title: "AI-Powered Engineering",
    summary:
      "I use AI tools professionally every day to ship faster without lowering the quality bar.",
    points: [
      "AI-assisted coding, refactoring and code review",
      "Faster research, debugging and documentation",
      "Prompting AI to analyze requirements and draft solutions",
      "Every AI output is checked, tested and owned by me",
    ],
    stack: [
      { icon: <SiOpenai />, name: "ChatGPT" },
      { icon: <TbSparkles />, name: "Claude" },
      { icon: <SiGithubcopilot />, name: "Copilot" },
    ],
  },
];

const Expertise = () => {
  return (
    <div className="container mx-auto">
      <SectionHeading
        index="01"
        eyebrow="Expertise"
        title="What I"
        highlight="do best."
        description="A software developer who connects business needs with clean technical solutions, across ERP systems, the web and AI-powered workflows."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {areas.map((area, index) => (
          <motion.article
            key={area.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`card card-glow group overflow-hidden p-7 xl:p-10 ${area.featured ? "lg:col-span-2" : ""}`}
          >
            {area.featured && (
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
            )}
            <div className={`relative ${area.featured ? "lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-12" : ""}`}>
              <div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-3xl flex items-center justify-center group-hover:bg-accent group-hover:text-bg transition-colors duration-300">
                    {area.icon}
                  </div>
                  {area.badge && (
                    <span className="chip text-coral border-coral/30">{area.badge}</span>
                  )}
                </div>
                <h3 className={`mt-6 font-display font-bold tracking-tight ${area.featured ? "text-3xl xl:text-4xl" : "text-2xl xl:text-3xl"}`}>
                  {area.title}
                </h3>
                <p className="mt-3 text-muted">{area.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {area.stack.map((s) => (
                    <li key={s.name} className="chip gap-2">
                      <span className="text-accent text-sm">{s.icon}</span>
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className={`mt-8 lg:mt-0 grid gap-3 ${area.featured ? "sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 content-start" : "mt-8 lg:mt-8"}`}>
                {area.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 w-5 h-5 shrink-0 rounded-full bg-accent/15 text-accent flex items-center justify-center text-xs">
                      <FiCheck />
                    </span>
                    <span className="text-fg/85">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default Expertise;
