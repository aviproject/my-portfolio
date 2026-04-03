"use client";

import { Separator } from "@/components/ui/separator";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pb-8 pt-4">
      <div className="mx-auto max-w-6xl px-6">
        <Separator className="mb-8 bg-border/30" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Avaneesh Prajapati. Built with Next.js &
            Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/avaneesh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href="https://linkedin.com/in/avaneesh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href="mailto:avaneesh@example.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
