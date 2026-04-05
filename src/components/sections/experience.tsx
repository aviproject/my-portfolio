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
      "Architected and led development of a multi-tenant PaaS platform serving enterprise clients",
      "Developed accounts payable automation platform with OCR capabilities",
      "Integrated QuickBooks, Xero, and Sage APIs for seamless data flow",
      "Mentored a team of 3 developers and established coding standards",
    ],
    current: true,
  },
  {
    key: "2",
    role: "Software Engineer",
    company: "Techgrains Technologies",
    period: "2024 — 2025",
    achievements: [
      "Communicated with multination client provide solutions and support",
      "Integrated Microsoft Graph API for enterprise email management solution",
      "Reduced deployment time by 60% through CI/CD pipeline optimization",
    ],
  },
  {
    key: "3",
    role: "Software Developer",
    company: "Ace Infoways",
    period: "2023 — 2024",
    achievements: [
      "Built customer-facing analytics dashboards processing 1M+ data points",
      "Developed full-stack web applications and internal tools",
      "Implemented unit testing and continuous integration practices,reducing bugs and improving code quality",
    ],
  },
  {
    key: "4",
    role: "Software Developer",
    company: "Intellimedia Networks",
    period: "2021 — 2023",
    achievements: [
      "Built responsive web applications using React and Node.js",
      "Contributed to API development and third-party service integrations",
      "Participated in agile sprints delivering features on time",
    ],
  },
  {
    key: "5",
    role: "Software Developer Intern",
    company: "Intellimedia Networks",
    period: "2020 — 2021",
    achievements: [
      "Built and maintained web and desktop applications for Windows and macOS using React, Next.js, and Electron",
      "Integrated REST and GraphQL APIs to support data-driven features",
      "Developed and Deployed cross-platform desktop apps for Windows and macOS.",
    ],
  },
];

export function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">
              Chapter IV
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
              The Odyssey
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground/90 font-serif italic max-w-2xl leading-relaxed">
              "Every great system is the culmination of countless battles won and lessons learned. This is my professional expedition."
            </p>
          </div>
        </AnimatedElement>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[23px] top-2 bottom-2 w-px bg-border/50 hidden sm:block" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <AnimatedElement key={exp.key} delay={0.12 * (idx + 1)}>
                <motion.div
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="group relative flex gap-6"
                >
                  {/* Timeline dot */}
                  <div className="hidden sm:flex flex-col items-center shrink-0">
                    <div
                      className={`relative z-10 flex items-center justify-center w-[48px] h-[48px] rounded-xl border transition-colors ${exp.current
                        ? "bg-primary/15 border-primary/40 text-primary"
                        : "bg-card/70 backdrop-blur-md border-border/50 text-muted-foreground group-hover:border-primary/30 group-hover:text-primary"
                        }`}
                    >
                      <Briefcase className="size-5" />
                    </div>
                  </div>

                  {/* Content card */}
                  <div
                    className={`flex-1 p-6 rounded-2xl border transition-colors ${exp.current
                      ? "bg-primary/5 border-primary/20"
                      : "bg-card/70 backdrop-blur-md border-border/50 group-hover:border-primary/20"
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
                          <Badge className="rounded-lg text-xs font-medium px-3 py-1 bg-primary/15 text-primary border-0">
                            Current
                          </Badge>
                        )}
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
