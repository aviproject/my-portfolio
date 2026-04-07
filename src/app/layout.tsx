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
  metadataBase: new URL("https://avaneeshprajapati.vercel.app"), // User should update this
  title: {
    default: "Avaneesh Prajapati | Senior Software Developer",
    template: "%s | Avaneesh Prajapati",
  },
  description:
    "Portfolio of Avaneesh Prajapati — Senior Software Developer who builds scalable SaaS systems, automation platforms, and complex API integrations for real-world business applications.",
  keywords: [
    "Avaneesh Prajapati",
    "Senior Software Developer",
    "Full Stack Developer",
    "Frontend Engineer",
    "Backend Engineer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "SaaS Architecture",
  ],
  authors: [{ name: "Avaneesh Prajapati" }],
  creator: "Avaneesh Prajapati",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://avaneeshprajapati.vercel.app", // User should update this
    title: "Avaneesh Prajapati | Senior Software Developer",
    description:
      "I build scalable SaaS systems, automation platforms, and complex API integrations for real-world business applications.",
    siteName: "Avaneesh Prajapati",
    images: [
      {
        url: "/og-image.png", // User should add an og-image to public folder
        width: 1200,
        height: 630,
        alt: "Avaneesh Prajapati Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avaneesh Prajapati | Senior Software Developer",
    description: "I build scalable SaaS systems, automation platforms, and complex API integrations.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "dnRTpeVRksmemAgDxFx1cUUYkpt31exG08Qtt7tKrcA", // Add your Google verification code here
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
