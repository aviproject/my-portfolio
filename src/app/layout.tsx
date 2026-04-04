import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Avaneesh Prajapati | Senior Software Developer",
  description:
    "Portfolio of Avaneesh Prajapati — Senior Software Developer specializing in scalable SaaS platforms, automation systems, and high-performance web applications.",
  keywords: [
    "Software Developer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "SaaS",
    "Portfolio",
  ],
  authors: [{ name: "Avaneesh Prajapati" }],
  openGraph: {
    title: "Avaneesh Prajapati | Senior Software Developer",
    description:
      "Building scalable SaaS platforms, automation systems, and high-performance web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
