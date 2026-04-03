"use client";

import { useState } from "react";
import { SectionWrapper, AnimatedElement } from "@/components/animations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Layers } from "lucide-react";

interface Project {
  title: string;
  description: string;
  details: string[];
  techStack: string[];
  accent: string;
}

const PROJECTS: Project[] = [
  {
    title: "Accounts Payable Automation Platform",
    description:
      "End-to-end invoice automation platform enabling enterprises to process, approve, and reconcile invoices at scale with seamless ERP integrations.",
    details: [
      "OCR-based invoice processing with intelligent data extraction",
      "Multi-level approval workflows with role-based access control",
      "Direct integrations with QuickBooks, Xero, and Sage",
      "Built as a scalable PaaS system serving multiple tenants",
    ],
    techStack: ["React", "Node.js", "NestJS", "GraphQL", "PostgreSQL", "OCR"],
    accent: "from-cyan-500/10 to-blue-500/10",
  },
  {
    title: "Email Management Dashboard",
    description:
      "Enterprise email management tool with a custom inbox UI, real-time sync, and deep Microsoft 365 integration for seamless communication workflows.",
    details: [
      "Microsoft Graph API integration for mail, calendar & contacts",
      "MSAL-based authentication with secure token management",
      "Custom inbox UI with threading, search, and filters",
      "Real-time sync and notification system",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Microsoft Graph API",
      "MSAL",
      "Tailwind CSS",
    ],
    accent: "from-violet-500/10 to-purple-500/10",
  },
  {
    title: "Customer Analytics Tool",
    description:
      "Data-driven analytics platform providing actionable customer behavior insights through interactive dashboards and automated reporting.",
    details: [
      "Customer behavior insights with cohort analysis",
      "Interactive data visualization dashboards with real-time updates",
      "Automated report generation and scheduling",
      "Integration with multiple data sources and ETL pipelines",
    ],
    techStack: [
      "React",
      "D3.js",
      "Node.js",
      "REST APIs",
      "Hasura",
      "PostgreSQL",
    ],
    accent: "from-emerald-500/10 to-teal-500/10",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <AnimatedElement delay={0.15 * (index + 1)}>
      <motion.div
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="group relative rounded-2xl bg-card border border-border/50 hover:border-primary/30 overflow-hidden transition-colors h-full flex flex-col"
      >
        {/* Top gradient accent bar */}
        <div
          className={`h-1 w-full bg-gradient-to-r ${project.accent}`}
        />

        <div className="p-6 flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
              <Layers className="size-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold leading-snug mb-1">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>

          {/* Expandable details */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <ul className="space-y-2 mb-4 ml-1">
                  {project.details.map((detail, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 mt-auto pt-4">
            {project.techStack.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="rounded-md text-[11px] font-medium px-2 py-0.5 bg-secondary/70 text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border/40">
            <Button
              variant="ghost"
              size="sm"
              className="text-xs gap-1.5 text-muted-foreground hover:text-primary"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? (
                <>
                  Show Less <ChevronUp className="size-3.5" />
                </>
              ) : (
                <>
                  View Details <ChevronDown className="size-3.5" />
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs gap-1.5 text-muted-foreground hover:text-primary ml-auto"
            >
              <ExternalLink className="size-3.5" />
              Demo
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatedElement>
  );
}

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedElement>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">
            Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
            Featured Work
          </h2>
        </AnimatedElement>

        <AnimatedElement delay={0.1}>
          <Separator className="mb-12 bg-border/50" />
        </AnimatedElement>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
