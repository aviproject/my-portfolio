"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, FileDown } from "lucide-react";
import { hoverButton } from "@/components/animations";

export function HeroSection() {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[100px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto px-6">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-12 items-center">
          {/* Left — Text content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Status badge */}
            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-border/50 bg-muted/30 backdrop-blur-sm text-sm text-muted-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for new opportunities
            </motion.div> */}

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-4 leading-[0.9]"
            >
              <span className="text-foreground">Avaneesh</span>
              <br />
              <span className="text-foreground/60">Prajapati</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="text-base sm:text-lg font-semibold text-muted-foreground mb-6 tracking-[0.25em] uppercase"
            >
              Senior Software Developer
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed font-light"
            >
              I build scalable SaaS systems, automation platforms, and complex
              API integrations for real-world business applications.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4"
            >
              <motion.div variants={hoverButton} whileHover="hover" whileTap="tap">
                <Button
                  size="lg"
                  className="rounded-xl px-8 h-12 text-sm font-semibold gap-2.5 text-white shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
                  }}
                  onClick={scrollToProjects}
                >
                  View Projects
                  <ArrowDown className="size-4" />
                </Button>
              </motion.div>
              <motion.div variants={hoverButton} whileHover="hover" whileTap="tap">
                <a href="/Resume.pdf" download="Avaneesh_Prajapati_Resume.pdf">
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-xl px-8 h-12 text-sm font-semibold gap-2.5 border-border/60 text-muted-foreground hover:border-foreground/50 hover:text-foreground hover:bg-foreground/5 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <FileDown className="size-4" />
                    Download CV
                  </Button>
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Right — Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-1 lg:order-2 flex justify-center"
          >
            {/* Subtle continuous float */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="relative group cursor-pointer"
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Decorative concentric rings — adds visual weight */}
                <div className="absolute -inset-10 rounded-full border border-border/10 hidden lg:block" />
                <div className="absolute -inset-20 rounded-full border border-border/5 hidden lg:block" />

                {/* Animated gradient glow ring */}
                <div
                  className="absolute -inset-[3px] rounded-full opacity-75 group-hover:opacity-100 blur-[2px] group-hover:blur-[6px] transition-all duration-500"
                  style={{
                    background:
                      "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #6366f1, #3b82f6)",
                  }}
                />

                {/* Subtle ambient glow behind image */}
                <div className="absolute -inset-4 rounded-full bg-blue-500/10 blur-2xl group-hover:bg-purple-500/15 transition-colors duration-700" />

                {/* Image container */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-background shadow-lg group-hover:shadow-2xl group-hover:shadow-blue-500/20 transition-shadow duration-500">
                <Image
                  src="/profile.png"
                  alt="Avaneesh Prajapati"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
