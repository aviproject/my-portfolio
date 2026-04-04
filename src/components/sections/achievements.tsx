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
      "Earned professional certification from IBM demonstrating expertise in Python programming, data analysis, and application development.",
    icon: <Award className="size-6" />,
    certificateUrl: "https://courses.cognitiveclass.ai/certificates/67e0eeaa23d74121962bd9b8de9773e9",
  },
  {
    title: "Hacktoberfest Participant",
    description:
      "Active contributor to open-source projects during Hacktoberfest, demonstrating commitment to the developer community and collaborative development.",
    icon: <Trophy className="size-6" />,
  },
];

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements">
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">
              Interlude
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
              Accolades
            </h2>
          </div>
        </AnimatedElement>

        <div className="grid sm:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((achievement, idx) => (
            <AnimatedElement key={achievement.title} delay={0.15 * (idx + 1)}>
              <motion.div
                variants={hoverCard}
                whileHover="hover"
                className="group p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/70 hover:border-primary/40 transition-colors h-full shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary/15 transition-colors shrink-0">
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
            </AnimatedElement>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
