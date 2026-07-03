import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaviya A | AI & Data Science Engineer Portfolio",
  description:
    "Premium recruiter-focused portfolio for Kaviya A, final-year AI & Data Science student, Java Developer, and Data Analyst.",
  keywords: [
    "Kaviya A",
    "AI Data Science",
    "Java Developer",
    "Machine Learning",
    "NLP",
    "Data Analyst",
    "Portfolio"
  ],
  authors: [{ name: "Kaviya A" }],
  openGraph: {
    title: "Kaviya A | AI & Data Science Engineer Portfolio",
    description: "Java, AI, ML, NLP, data analytics, and full-stack project portfolio.",
    type: "website",
    url: "https://kaviya-portfolio.vercel.app"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise">{children}</body>
    </html>
  );
}
