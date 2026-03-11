import { FEATURES } from "@/lib/constants/landing-page-data";
import FeatureCard from "./feature-card";

export default function Features() {
  return (
    <section className="py-6 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-black text-center mb-16">
          Everything you need to know
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
