"use client";

import { SectionWrapper, AnimatedElement } from "@/components/animations";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";

interface Achievement {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: "IBM Python Certification",
    description:
      "Earned professional certification from IBM demonstrating expertise in Python programming, data analysis, and application development.",
    icon: <Award className="size-6" />,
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
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
            Achievements
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
            Recognition & Certifications
          </h2>
        </AnimatedElement>

        <AnimatedElement delay={0.1}>
          <Separator className="mb-12 bg-border/50" />
        </AnimatedElement>

        <div className="grid sm:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((achievement, idx) => (
            <AnimatedElement key={achievement.title} delay={0.15 * (idx + 1)}>
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-colors h-full"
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
