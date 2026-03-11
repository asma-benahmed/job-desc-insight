import { STEPS } from "@/lib/constants/landing-page-data";
import StepItem from "./step-item";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="pt-24 pb-14 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-black text-center mb-20">
          Three steps to clarity
        </h2>
        <ol>
          {STEPS.map((step, index) => (
            <StepItem
              key={step.n}
              {...step}
              isLast={index === STEPS.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
