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
      "Designed and built a PaaS-based accounts payable automation platform that drastically reduced manual invoice processing by automating OCR data extraction, approval workflows, and deep financial integrations (QuickBooks, Xero, Sage).",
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
      "Developed a secure email management dashboard integrating Microsoft Graph API and MSAL, enabling robust real-time email processing and streamlined automation workflows for critical enterprise use cases.",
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
      "Architected a high-performance customer analytics engine that processes disparate e-commerce data streams into real-time, actionable visualization dashboards, allowing marketing teams to easily optimize cohort targeting.",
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
      "Engineered a modular, highly secure taxation infrastructure capable of automating complex US tax liability calculations and reporting, ensuring strict audit compliance and reducing manual filing errors.",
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
      "Designed a globally distributed, real-time news propagation platform leveraging WebSockets and DynamoDB to intelligently route sub-second content updates across multi-origin channel networks.",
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
      "Built a fully integrated community fitness platform that successfully bridged virtual and physical engagement through real-time streaming, instructor scheduling, and robust localized meetups, heavily driving user retention.",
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
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        variants={hoverCard}
        whileHover="hover"
        className="group relative rounded-2xl bg-card dark:bg-gradient-to-b dark:from-gray-900 dark:to-black backdrop-blur-md border border-border/50 dark:border-gray-800 hover:border-blue-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden transition-all duration-300 h-full flex flex-col"
      >
        {/* Top gradient accent bar */}
        <div
          className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`}
        />

        <div className="p-6 flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5 shadow-sm group-hover:scale-110 transition-transform duration-300">
              {project.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight leading-snug mb-1.5 text-foreground dark:text-white">
                {project.title}
              </h3>
              <p className={`text-sm text-muted-foreground dark:text-gray-400 leading-relaxed ${expanded ? "" : "line-clamp-2"}`}>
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
    </>
  );
}

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <div className="mx-auto max-w-5xl px-6">
        <AnimatedElement>
          <div className="flex flex-col items-start relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-500 mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400/70 mb-2">
              Chapter III
            </p>
            <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-5 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              The Craft
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground dark:text-gray-300 font-serif border-l-2 border-blue-500 pl-5 italic max-w-2xl leading-relaxed py-1">
              "Theory is empty until applied. These are the systems, solutions, and platforms I've engineered to impact the real world."
            </p>
          </div>
        </AnimatedElement>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
