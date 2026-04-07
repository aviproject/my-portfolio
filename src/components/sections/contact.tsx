"use client";

import { SectionWrapper, AnimatedElement, hoverCard, hoverButton } from "@/components/animations";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: "avaneesh@example.com",
    href: "mailto:avaneesh@example.com",
    icon: <Mail className="size-5" />,
    description: "Reach out for opportunities, collaborations, or discussions",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/avaneesh",
    href: "https://linkedin.com/in/avaneesh",
    icon: <LinkedinIcon className="size-5" />,
    description: "Let's connect and discuss engineering, systems, or opportunities",
  },
  {
    label: "GitHub",
    value: "github.com/avaneesh",
    href: "https://github.com/aviproject",
    icon: <GithubIcon className="size-5" />,
    description: "Explore my code, projects, and system implementations",
  },
];

export function ContactSection() {
  return (
    <SectionWrapper id="contact">
      <div className="max-w-5xl mx-auto px-6 space-y-10">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-8 mt-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400/70 mb-2">
              Epilogue
            </p>
            <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-5 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Next Horizons
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground dark:text-gray-300 font-serif border-l-2 border-blue-500 pl-5 italic max-w-2xl leading-relaxed py-1">
              "I'm focused on building scalable systems, solving complex engineering challenges, and contributing to impactful products. If you're working on something interesting, let's connect."
            </p>
          </div>
        </AnimatedElement>

        <div className="grid sm:grid-cols-3 gap-5">
          {CONTACT_LINKS.map((link, idx) => (
            <AnimatedElement key={link.label} delay={0.12 * (idx + 1)}>
              <motion.a
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                variants={hoverCard}
                whileHover="hover"
                className="group block p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/70 hover:border-primary/40 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary/15 transition-colors">
                    {link.icon}
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground/0 group-hover:text-primary transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="text-base font-semibold mb-1">{link.label}</h3>
                <p className="text-sm text-muted-foreground">
                  {link.description}
                </p>
              </motion.a>
            </AnimatedElement>
          ))}
        </div>

        {/* CTA */}
        <AnimatedElement delay={0.5}>
          <div className="mt-16 text-center">
            <div className="p-8 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 shadow-xl shadow-blue-500/10 hover:scale-[1.02] transition-all duration-300">
              <h3 className="text-xl tracking-tight text-foreground dark:text-white font-bold mb-3">
                Let's build scalable systems that solve real-world problems.
              </h3>
              <p className="text-sm text-muted-foreground dark:text-gray-400 leading-relaxed mb-6 max-w-md mx-auto">
                I am actively open to discussing complex engineering challenges and impactful architectural roles.
              </p>
              <motion.div variants={hoverButton} whileHover="hover" whileTap="tap" className="inline-block">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white rounded-xl px-8 h-11 text-sm font-semibold shadow-sm"
                  onClick={() =>
                    window.open("mailto:avaneesh@example.com", "_blank")
                  }
                >
                  <Mail className="size-4 mr-2" />
                  Let's Connect
                </Button>
              </motion.div>

              <div className="mt-8 flex items-center justify-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <p className="text-sm font-medium text-muted-foreground dark:text-gray-300">
                  Open to full-time roles, freelance projects, and collaborations
                </p>
              </div>
            </div>
          </div>
        </AnimatedElement>
      </div>
    </SectionWrapper>
  );
}
