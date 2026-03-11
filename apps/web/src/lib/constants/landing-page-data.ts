export const FEATURES = [
  {
    icon: "⏱️",
    title: "Reading Time",
    desc: "Know exactly how long a job description takes to read before you commit.",
  },
  {
    icon: "🔑",
    title: "Top Keywords",
    desc: "Surface the 5 most-repeated skills so you know what matters.",
  },
  {
    icon: "🏷️",
    title: "Suggested Title",
    desc: "Get a clean, keyword-rich title you can use on your resume.",
  },
  {
    icon: "🏢",
    title: "LinkedIn Industry",
    desc: "Instantly map the role to the right LinkedIn industry code.",
  },
];

export const STEPS = [
  {
    n: "01",
    label: "Paste",
    desc: "Drop in any job description.",
  },
  {
    n: "02",
    label: "Analyze",
    desc: "Our engine extracts signal from the noise in milliseconds.",
  },
  {
    n: "03",
    label: "Act",
    desc: "Tailor your resume and application with precision.",
  },
];

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Job Insight",
  description:
    "Analyze job descriptions instantly. Get reading time, top keywords, and LinkedIn industry code.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "All",
  url: "https://jobinsight.app",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};