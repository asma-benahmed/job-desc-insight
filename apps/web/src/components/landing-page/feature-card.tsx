type Props = Readonly<{
  icon: string;
  title: string;
  desc: string;
}>;

export default function FeatureCard({ icon, title, desc }: Props) {
  return (
    <article className="p-6 rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-2 hover:shadow-lg hover:border-purple-200">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
    </article>
  );
}
