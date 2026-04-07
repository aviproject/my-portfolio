"use client";

import { SectionWrapper, AnimatedElement } from "@/components/animations";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

interface Experience {
  key: string
  role: string;
  company: string;
  period: string;
  achievements: string[];
  current?: boolean;
}

const EXPERIENCES: Experience[] = [
  {
    key: "1",
    role: "Senior Software Developer",
    company: "Pacific Group of Companies",
    period: "2025 — 2026",
    achievements: [
      "Architected and led development of a multi-tenant PaaS platform, scaling operations to securely support diverse enterprise clients",
      "Developed an accounts payable automation platform with OCR capabilities, significantly reducing manual data entry and processing errors",
      "Integrated QuickBooks, Xero, and Sage APIs to enable seamless financial data flow across enterprise systems",
      "Mentored a team of 3 developers and established coding standards to improve overall code quality and delivery speed",
    ],
    current: true,
  },
  {
    key: "2",
    role: "Software Engineer",
    company: "Techgrains Technologies",
    period: "2024 — 2025",
    achievements: [
      "Partnered directly with multinational clients to gather complex requirements and deliver tailored, high-impact technical solutions",
      "Integrated Microsoft Graph API to build a robust enterprise email management solution, streamlining internal communications",
      "Reduced deployment time by 60% through CI/CD pipeline optimization, accelerating feature releases and developer velocity",
    ],
  },
  {
    key: "3",
    role: "Software Developer",
    company: "Ace Infoways",
    period: "2023 — 2024",
    achievements: [
      "Built customer-facing analytics dashboards capable of processing 1M+ data points, providing real-time actionable insights",
      "Developed scalable full-stack web applications and internal management tools to heavily streamline operational workflows",
      "Implemented comprehensive unit testing and CI practices, drastically reducing production bugs and ensuring reliable code quality",
    ],
  },
  {
    key: "4",
    role: "Software Developer",
    company: "Intellimedia Networks",
    period: "2021 — 2023",
    achievements: [
      "Built highly responsive web applications using React and Node.js, ensuring optimal user experiences across all devices and platforms",
      "Drove REST API development and deep third-party service integrations to significantly expand core platform capabilities",
      "Actively led agile sprints, consistently delivering complex technical features on time to meet strict business deadlines",
    ],
  },
  {
    key: "5",
    role: "Software Developer Intern",
    company: "Intellimedia Networks",
    period: "2020 — 2021",
    achievements: [
      "Engineered cross-platform web and desktop applications using React, Next.js, and Electron, expanding product reach to Windows and macOS",
      "Integrated REST and GraphQL APIs to power dynamic, data-driven application features with high performance and low latency",
      "Managed the end-to-end development and deployment lifecycle for multiple cross-platform desktop applications",
    ],
  },
];

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <div className="mx-auto max-w-5xl px-6">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400/70 mb-2">
              Chapter IV
            </p>
            <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-5 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              The Odyssey
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground dark:text-gray-300 font-serif border-l-2 border-blue-500 pl-5 italic max-w-2xl leading-relaxed py-1">
              "Every great system is the culmination of countless battles won and lessons learned. This is my professional expedition."
            </p>
          </div>
        </AnimatedElement>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-blue-500/40 via-border dark:via-gray-700 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: idx * 0.12 }}
                className="group relative flex gap-6"
              >
                  {/* Timeline dot */}
                  <div className="hidden sm:flex flex-col items-center shrink-0">
                    <div
                      className={`relative z-10 flex items-center justify-center w-[48px] h-[48px] rounded-xl bg-blue-500/10 border border-blue-500/30 shadow-md text-blue-400 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all duration-300 ${
                        exp.current ? "ring-2 ring-blue-500/40" : ""
                      }`}
                    >
                      <Briefcase className="size-5" />
                    </div>
                  </div>

                  {/* Content card */}
                  <div
                    className={`flex-1 rounded-2xl backdrop-blur-md border transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-blue-500/10 ${
                      exp.current
                        ? "p-6 sm:p-8 bg-gradient-to-br from-blue-500/10 to-transparent dark:from-blue-900/30 dark:to-gray-900/80 border-blue-500/50 border-[1.5px] shadow-2xl shadow-blue-500/20"
                        : "p-6 bg-card dark:bg-gray-900/60 border-border/50 dark:border-gray-800 group-hover:border-blue-500/40"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-base font-semibold">{exp.role}</h3>
                        <p className="text-sm text-primary/80">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className="rounded-lg text-xs font-medium px-3 py-1 bg-secondary/70 text-muted-foreground shrink-0"
                        >
                          {exp.period}
                        </Badge>
                        {exp.current && (
                          <Badge className="bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2 py-1 rounded-md text-xs font-medium">
                            Current
                          </Badge>
                        )}
                      </div>
                    </div>

                    <ul className="space-y-3 mt-4">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-muted-foreground dark:text-gray-300 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/50" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
