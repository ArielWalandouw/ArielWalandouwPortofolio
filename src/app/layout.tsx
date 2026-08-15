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
  title: "Ariel Walandouw | Full Stack Developer & Data Scientist",
  description:
    "Personal portfolio of Ariel Walandouw — Full Stack Developer and Data Scientist working on web applications and data science projects.",
  keywords: [
    "Ariel Walandouw",
    "Full Stack Developer",
    "Data Scientist",
    "Web Development",
    "Data Science",
  ],
  openGraph: {
    title: "Ariel Walandouw | Full Stack Developer & Data Scientist",
    description:
      "Portfolio of Ariel Walandouw — building web applications and data-driven tools.",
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