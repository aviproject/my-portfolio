"use client";

import { SectionWrapper, AnimatedElement } from "@/components/animations";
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
    href: "https://github.com/avaneesh",
    icon: <GithubIcon className="size-5" />,
    description: "Check out my open source work",
  },
];

export function ContactSection() {
  return (
    <SectionWrapper id="contact">
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedElement>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-base text-muted-foreground max-w-lg mb-6">
            I&apos;m always open to discussing new projects, opportunities, or
            just having a conversation about technology.
          </p>
        </AnimatedElement>

        <AnimatedElement delay={0.1}>
          <Separator className="mb-12 bg-border/50" />
        </AnimatedElement>

        <div className="grid sm:grid-cols-3 gap-5">
          {CONTACT_LINKS.map((link, idx) => (
            <AnimatedElement key={link.label} delay={0.12 * (idx + 1)}>
              <motion.a
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group block p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-colors"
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
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 h-11 text-sm font-semibold"
                onClick={() =>
                  window.open("mailto:avaneesh@example.com", "_blank")
                }
              >
                <Mail className="size-4 mr-2" />
                Send Me a Message
              </Button>
            </div>
          </div>
        </AnimatedElement>
      </div>
    </SectionWrapper>
  );
}
