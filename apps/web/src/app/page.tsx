import CtaBanner from "@/components/landing-page/cta-banner";
import Features from "@/components/landing-page/features";
import Footer from "@/components/landing-page/footer";
import Hero from "@/components/landing-page/hero";
import HowItWorks from "@/components/landing-page/how-it-works";
import Navbar from "@/components/landing-page/navbar";
import { jsonLd } from "@/lib/constants/landing-page-data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Insight — Decode Any Job Description in Seconds",
  description:
    "Instantly analyze job descriptions: reading time, top keywords, suggested title, and LinkedIn industry code. Free tool for job seekers and recruiters.",
  openGraph: {
    type: "website",
    title: "Job Insight — Decode Any Job Description in Seconds",
    description:
      "Instantly analyze job descriptions: reading time, top keywords, suggested title, and LinkedIn industry code.",
  },
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <Features />
          <HowItWorks />
          <CtaBanner />
        </main>
        <Footer />
      </div>
    </>
  );
}
