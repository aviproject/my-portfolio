"use client";

import { SectionWrapper, AnimatedElement } from "@/components/animations";
import { Separator } from "@/components/ui/separator";

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <div className="mx-auto max-w-5xl px-6">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400/70 mb-2">
              Chapter I
            </p>
            <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-5 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              The Architect
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground dark:text-gray-300 font-serif border-l-2 border-blue-500 pl-5 italic max-w-2xl leading-relaxed py-1">
              "I don't just write code; I architect systems that resolve real-world complexities and scale effortlessly into the future."
            </p>
          </div>
        </AnimatedElement>

        <div className="grid md:grid-cols-[1fr_1.5fr] gap-10 items-start">
          {/* Left stat column */}
          <AnimatedElement delay={0.2}>
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/50 dark:border-gray-800 hover:border-blue-500/50 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group cursor-default">
                <p className="text-5xl font-extrabold text-blue-500 mb-1 group-hover:text-blue-400 transition-colors">5+</p>
                <p className="text-sm text-muted-foreground dark:text-gray-400 group-hover:text-foreground dark:group-hover:text-gray-300 transition-colors">
                  Years of Experience
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/50 dark:border-gray-800 hover:border-blue-500/50 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group cursor-default">
                <p className="text-5xl font-extrabold text-blue-500 mb-1 group-hover:text-blue-400 transition-colors">6+</p>
                <p className="text-sm text-muted-foreground dark:text-gray-400 group-hover:text-foreground dark:group-hover:text-gray-300 transition-colors">
                  Production Apps Delivered
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-card/70 backdrop-blur-md border border-border/50 dark:border-gray-800 hover:border-blue-500/50 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group cursor-default">
                <p className="text-3xl sm:text-4xl font-extrabold text-blue-500 mb-2 group-hover:text-blue-400 transition-colors">SaaS</p>
                <p className="text-sm text-muted-foreground dark:text-gray-400 group-hover:text-foreground dark:group-hover:text-gray-300 transition-colors">
                  & PaaS Enterprise Systems
                </p>
              </div>
            </div>
          </AnimatedElement>

          {/* Right content */}
          <AnimatedElement delay={0.3}>
            <div className="space-y-8 max-w-lg w-full">
              {/* Section 1 */}
              <div>
                <h3 className="text-lg font-bold text-foreground dark:text-white tracking-wide uppercase mb-3">
                  What I Do
                </h3>
                <ul className="space-y-2 text-muted-foreground dark:text-gray-300 text-base sm:text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold mt-0.5">▹</span>
                    Build scalable SaaS & PaaS platforms
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold mt-0.5">▹</span>
                    Design complex API-driven systems
                  </li>
                </ul>
              </div>

              {/* Section 2 */}
              <div>
                <h3 className="text-lg font-bold text-foreground dark:text-white tracking-wide uppercase mb-3">
                  Experience
                </h3>
                <ul className="space-y-2 text-muted-foreground dark:text-gray-300 text-base sm:text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold mt-0.5">▹</span>
                    5+ years in enterprise applications
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold mt-0.5">▹</span>
                    Finance, analytics & streaming domains
                  </li>
                </ul>
              </div>

              {/* Section 3 */}
              <div>
                <h3 className="text-lg font-bold text-foreground dark:text-white tracking-wide uppercase mb-3">
                  Focus
                </h3>
                <ul className="space-y-2 text-muted-foreground dark:text-gray-300 text-base sm:text-lg">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold mt-0.5">▹</span>
                    Automation platforms
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold mt-0.5">▹</span>
                    System architecture & clean code
                  </li>
                </ul>
              </div>
            </div>
          </AnimatedElement>
        </div>
      </div>
    </SectionWrapper>
  );
}
