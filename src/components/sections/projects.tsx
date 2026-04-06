"use client";

import { useState } from "react";
import { SectionWrapper, AnimatedElement, hoverCard, hoverButton } from "@/components/animations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Layers, Mail, BarChart3, Calculator, Newspaper, Dumbbell } from "lucide-react";

interface Project {
  title: string;
  description: string;
  details: string[];
  techStack: string[];
  accent: string;
  icon: React.ReactNode;
}

const PROJECTS: Project[] = [
  {
    title: "Accounts Payable Automation Platform",
    description:
      "Smart Accounts Payable automation software that streamlines invoice processing, purchase orders, and vendor communications on a single platform. Enables better visibility and control over expenses while supporting multiple payment methods such as ACH, wire transfer, credit card, and checks.",
    details: [
      "OCR-based invoice processing with intelligent data extraction",
      "Multi-level approval workflows with role-based access control",
      "Support for ACH, wire transfer, credit card, and check payments",
      "Purchase order management with vendor communication portal",
      "Built as a scalable PaaS system serving multiple tenants",
    ],
    techStack: ["NextJS", "Dot NET", "RestAPI", "SQL Server", "OCR"],
    accent: "from-cyan-500/10 to-blue-500/10",
    icon: <Layers className="size-5" />,
  },
  {
    title: "Email Management Dashboard",
    description:
      "Built a secure dashboard that integrates with Microsoft Outlook using MSAL authentication to fetch and manage customer emails.",
    details: [
      "Microsoft Graph API integration for mail, calendar & contacts",
      "MSAL-based authentication with secure token management",
      "Custom inbox UI with threading, search, and filters",
      "Real-time sync and notification system",
    ],
    techStack: [
      "React",
      "Dot NET",
      "TypeScript",
      "Microsoft Graph API",
      "MSAL",
      "Tailwind CSS",
      "Azure"
    ],
    accent: "from-violet-500/10 to-purple-500/10",
    icon: <Mail className="size-5" />,
  },
  {
    title: "Customer Analytics Tool",
    description:
      "E-commerce Customer Analytics Software leverages powerful data analytics to offer actionable insights into customer behavior, preferences, and interactions across various digital touchpoints.",
    details: [
      "Customer behavior insights with cohort analysis",
      "Interactive data visualization dashboards with real-time updates",
      "Automated report generation and scheduling",
      "Integration with multiple data sources and ETL pipelines",
    ],
    techStack: [
      "NextJS",
      "Node.js",
      "NestJS",
      "REST APIs",
      "PostgreSQL",
    ],
    accent: "from-emerald-500/10 to-teal-500/10",
    icon: <BarChart3 className="size-5" />,
  },
  {
    title: "Income-tax Service System",
    description:
      "Robust and modular software solutions for tax data management, calculation, and reporting. The product can manage your tax return and tax liability as per the US taxation system.",
    details: [
      "Tax return filing and liability calculation engine",
      "Support for multiple US tax forms and schedules",
      "Modular architecture for easy extensibility",
      "Secure data handling with audit trail and compliance reporting",
    ],
    techStack: ["NextJS", "Node.js", "NestJS", "PostgreSQL", "REST APIs"],
    accent: "from-amber-500/10 to-orange-500/10",
    icon: <Calculator className="size-5" />,
  },
  {
    title: "News Distribution System",
    description:
      "A news distribution platform where channels have groups with different origins. Channels can grab and send news based on their requirements to the same channel or other channel groups.",
    details: [
      "Multi-channel and multi-origin news aggregation",
      "Group-based content distribution with permission controls",
      "Cross-channel sharing and content routing engine",
      "Real-time feed updates and notification system",
    ],
    techStack: ["NextJS", "Node.js", "WebSockets", "MongoDB", "DynamoDB", "AWS", "REST APIs"],
    accent: "from-rose-500/10 to-pink-500/10",
    icon: <Newspaper className="size-5" />,
  },
  {
    title: "Fitness App",
    description:
      "Madly Fitness helps fitness enthusiasts connect with their favorite fitness instructors, explore the world of fitness virtually, and connect with like-minded people in-person.",
    details: [
      "Instructor discovery and booking system",
      "Virtual fitness class streaming and scheduling",
      "Community features for in-person meetups and events",
      "User profiles with progress tracking and goal setting",
    ],
    techStack: ["React", "Node.js", "ElectronJS", "Hasura", "GraphQL"],
    accent: "from-lime-500/10 to-green-500/10",
    icon: <Dumbbell className="size-5" />,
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
        variants={hoverCard}
        whileHover="hover"
        className="group relative rounded-2xl bg-card/70 backdrop-blur-md border border-border/70 hover:border-primary/40 overflow-hidden transition-colors h-full flex flex-col"
      >
        {/* Top gradient accent bar */}
        <div
          className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`}
        />

        <div className="p-6 flex-1 flex flex-col bg-gradient-to-b from-card to-secondary/10">
          {/* Header */}
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5 shadow-sm">
              {project.icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold leading-snug mb-1 text-foreground">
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
                className="rounded-md text-[11px] font-medium px-2 py-0.5 bg-background shadow-xs border-border/50 text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border/40">
            <motion.div variants={hoverButton} whileHover="hover" whileTap="tap">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs gap-1.5 text-muted-foreground hover:text-primary bg-secondary/30"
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
            </motion.div>
            {/* <motion.div variants={hoverButton} whileHover="hover" whileTap="tap" className="ml-auto">
              <Button
                variant="ghost"
                size="sm"
                className="text-xs gap-1.5 text-muted-foreground hover:text-primary bg-secondary/30"
              >
                <ExternalLink className="size-3.5" />
                Demo
              </Button>
            </motion.div> */}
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
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">
              Chapter III
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
              The Craft
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground/90 font-serif italic max-w-2xl leading-relaxed">
              "Theory is empty until applied. These are the systems, solutions, and platforms I've engineered to impact the real world."
            </p>
          </div>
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
