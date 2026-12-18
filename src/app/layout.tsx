import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://abhishek-kumar-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Abhishek Kumar | Software Developer & Data Analyst",
  description:
    "Portfolio of Abhishek Kumar — Computer Science Engineering graduate from Chandigarh University specializing in Software Development, Data Analytics, Java, Spring Boot, Python, React.js, and Business Intelligence.",
  keywords: [
    "Abhishek Kumar",
    "Software Developer",
    "Data Analyst",
    "Java Developer",
    "Spring Boot",
    "React.js",
    "MySQL",
    "Chandigarh University",
    "Full Stack Developer Portfolio",
  ],
  authors: [{ name: "Abhishek Kumar", url: "https://github.com/AbhishekCodedies" }],
  openGraph: {
    title: "Abhishek Kumar | Software Developer & Data Analyst",
    description:
      "Full-stack Java & React developer and SQL data analyst building scalable backend systems and optimized data workflows.",
    type: "website",
    locale: "en_IN",
    siteName: "Abhishek Kumar Portfolio",
    images: [
      {
        url: "/images/profile.png",
        width: 1024,
        height: 995,
        alt: "Abhishek Kumar — Software Developer & Data Analyst",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Kumar | Software Developer & Data Analyst",
    description:
      "Software Developer & Data Analyst skilled in Java, Spring Boot, Hibernate, React.js, and MySQL.",
    images: ["/images/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#080F1E] text-[#F8FAFC] antialiased selection:bg-[#00D9E8]/30">
        {children}
      </body>
    </html>
  );
}
