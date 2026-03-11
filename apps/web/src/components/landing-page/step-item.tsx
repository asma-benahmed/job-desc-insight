type Props = Readonly<{
  n: string;
  label: string;
  desc: string;
  isLast?: boolean;
}>;

export default function StepItem({ n, label, desc, isLast }: Props) {
  return (
    <li className="flex gap-2 items-start">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black bg-purple-600 text-white">
          {n}
        </div>

        {!isLast && (
          <div className="w-1 flex-1 bg-gradient-to-b from-purple-500 to-cyan-500 min-h-[64px]" />
        )}
      </div>

      <div className="pb-8 pt-1">
        <h3 className="text-xl font-black mb-2">{label}</h3>
        <p className="text-gray-500">{desc}</p>
      </div>
    </li>
  );
}
