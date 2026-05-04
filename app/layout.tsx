import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechVeda Solutions — Premium Software Development, AI/ML & SaaS | Ahmedabad, India",
  description:
    "TechVeda Solutions is a premium software development studio in Ahmedabad, India. We build web apps, mobile apps, AI/ML solutions, and SaaS products for startups and enterprises worldwide.",
  keywords: [
    "software development company India",
    "web development Ahmedabad",
    "AI ML development",
    "React Next.js development",
    "SaaS development company",
    "mobile app development India",
    "offshore software development",
  ],
  authors: [{ name: "TechVeda Solutions" }],
  creator: "TechVeda Solutions",
  openGraph: {
    title: "TechVeda Solutions — Premium Software Development",
    description:
      "Elite software development studio in Ahmedabad, India. Web, Mobile, AI/ML, SaaS — built for global clients.",
    type: "website",
    locale: "en_US",
    siteName: "TechVeda Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechVeda Solutions",
    description:
      "Premium software development studio — Ahmedabad, India. Trusted by 80+ global clients.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
