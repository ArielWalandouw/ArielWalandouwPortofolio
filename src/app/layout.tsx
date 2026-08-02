import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ariel Walandouw | AI & Full-Stack Developer",
  description:
    "Personal portfolio of Ariel Walandouw — AI Engineer, Full-Stack Developer and Data Scientist specializing in Machine Learning, Artificial Intelligence and modern web development.",
  keywords: [
    "Ariel Walandouw",
    "AI Engineer",
    "Full Stack Developer",
    "Data Scientist",
    "Machine Learning",
    "Web Development",
  ],
  openGraph: {
    title: "Ariel Walandouw | AI & Full-Stack Developer",
    description:
      "Portfolio of Ariel Walandouw — building AI-powered applications and modern digital solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} antialiased`}>
      <body className="bg-[#050816] text-white font-sans selection:bg-[#2563EB]/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}