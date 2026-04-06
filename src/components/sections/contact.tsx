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
    description: "Drop me an email anytime",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/avaneesh",
    href: "https://linkedin.com/in/avaneesh",
    icon: <LinkedinIcon className="size-5" />,
    description: "Let's connect professionally",
  },
  {
    label: "GitHub",
    value: "github.com/avaneesh",
    href: "https://github.com/aviproject?tab=repositories",
    icon: <GithubIcon className="size-5" />,
    description: "Check out my open source work",
  },
];

export function ContactSection() {
  return (
    <SectionWrapper id="contact">
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">
              Epilogue
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
              Next Horizons
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground/90 font-serif italic max-w-2xl leading-relaxed">
              "A story is only as good as its next chapter. I'm always open to discussing new engineering challenges, opportunities, and the future of technology."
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
                className="group block p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/70 hover:border-primary/40 transition-colors shadow-sm"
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
            <div className="p-8 rounded-2xl bg-gradient-to-b from-primary/5 to-transparent border border-border/30">
              <h3 className="text-xl font-semibold mb-3">
                Have a project in mind?
              </h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
                Whether it&apos;s a SaaS platform, automation tool, or a complex
                web application — I&apos;d love to hear about it.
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
                  Send Me a Message
                </Button>
              </motion.div>
            </div>
          </div>
        </AnimatedElement>
      </div>
    </SectionWrapper>
  );
}
