import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="mx-6 mb-20 rounded-3xl px-8 py-20 text-center bg-gradient-to-br from-gray-900 to-black text-white">

      <h2 className="text-4xl sm:text-5xl font-black mb-4">
        Ready to stop guessing?
      </h2>

      <p className="mb-8 text-lg text-white/70">
        Takes 10 seconds. No account needed.
      </p>

      <Link
        href="/app"
        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 hover:scale-105 transition"
      >
        Analyze a job description →
      </Link>

    </section>
  );
}