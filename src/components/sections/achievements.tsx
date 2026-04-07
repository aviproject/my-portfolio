"use client";

import { SectionWrapper, AnimatedElement, hoverCard } from "@/components/animations";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { Award, Trophy, ExternalLink } from "lucide-react";

interface Achievement {
  title: string;
  description: string;
  icon: React.ReactNode;
  certificateUrl?: string;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: "IBM Python Certification",
    description:
      "Earned IBM certification demonstrating proficiency in Python, data analysis, and building production-ready applications.",
    icon: <Award className="size-7" />,
    certificateUrl: "https://courses.cognitiveclass.ai/certificates/67e0eeaa23d74121962bd9b8de9773e9",
  },
  {
    title: "Hacktoberfest Participant",
    description:
      "Contributed to open-source projects during Hacktoberfest, collaborating with developers and improving real-world codebases.",
    icon: <Trophy className="size-7" />,
  },
];

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements">
      <div className="mx-auto max-w-5xl px-6">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400/70 mb-2">
              Interlude
            </p>
            <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-5 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Accolades
            </h2>
          </div>
        </AnimatedElement>

        <div className="grid sm:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((achievement, idx) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: idx * 0.1 }}
                variants={hoverCard}
                whileHover="hover"
                className="group relative p-6 rounded-2xl bg-card dark:bg-gradient-to-b dark:from-gray-900 dark:to-black backdrop-blur-md border border-border/50 dark:border-gray-800 hover:border-blue-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden transition-all duration-300 h-full flex flex-col"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300 shrink-0 shadow-md">
                    {achievement.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                    {achievement.certificateUrl && (
                      <a
                        href={achievement.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                      >
                        View Certificate
                        <ExternalLink className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
