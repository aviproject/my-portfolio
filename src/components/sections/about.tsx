"use client";

import { SectionWrapper, AnimatedElement } from "@/components/animations";
import { Separator } from "@/components/ui/separator";

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <div className="mx-auto max-w-4xl px-6">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">
              Chapter I
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
              The Architect
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground/90 font-serif italic max-w-2xl leading-relaxed">
              "I don't just write code; I architect systems that resolve real-world complexities and scale effortlessly into the future."
            </p>
          </div>
        </AnimatedElement>

        <div className="grid md:grid-cols-[1fr_1.5fr] gap-10 items-start">
          {/* Left stat column */}
          <AnimatedElement delay={0.2}>
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/50">
                <p className="text-4xl font-bold text-primary mb-1">5+</p>
                <p className="text-sm text-muted-foreground">
                  Years of Experience
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/50">
                <p className="text-4xl font-bold text-primary mb-1">6+</p>
                <p className="text-sm text-muted-foreground">
                  Production Apps Delivered
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/50">
                <p className="text-4xl font-bold text-primary mb-1">SaaS</p>
                <p className="text-sm text-muted-foreground">
                  & PaaS Enterprise Systems
                </p>
              </div>
            </div>
          </AnimatedElement>

          {/* Right content */}
          <AnimatedElement delay={0.3}>
            <div className="space-y-5">
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                I&apos;m a Senior Software Developer with 5+ years of experience
                building enterprise SaaS and PaaS applications in financial and
                analytics domains. I specialize in scalable architecture, API
                integrations, and delivering production-ready systems.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                My work spans across building automation platforms, integrating
                complex APIs (Microsoft Graph, ERP systems), and architecting
                frontend systems that scale. I thrive in environments where
                engineering quality directly impacts business outcomes.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                When I&apos;m not coding, I explore new technologies, contribute
                to open source, and mentor junior developers. I believe in
                writing clean, maintainable code that stands the test of time.
              </p>
            </div>
          </AnimatedElement>
        </div>
      </div>
    </SectionWrapper>
  );
}
