interface SubmitButtonProps {
  isPending: boolean;
  disabled?: boolean;
  label?: string;
}

export function SubmitButton({
  isPending,
  disabled,
  label = "Analyze →",
}: Readonly<SubmitButtonProps>) {
  return (
    <button
      type="submit"
      disabled={disabled || isPending}
      aria-disabled={disabled || isPending}
      className={`
        cursor-pointer w-full py-4 rounded-2xl font-bold text-base transition-all duration-200
        ${disabled || isPending ? "opacity-50 cursor-not-allowed" : "hover:scale-105 hover:shadow-lg"}
        bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
        text-white
      `}
      style={{
        fontFamily: "var(--font-display)",
      }}
    >
      {isPending ? (
        <span className="flex items-center justify-center gap-2">
          <svg
            className="animate-spin w-5 h-5 text-white"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
              strokeOpacity="0.25"
            />
            <path
              d="M12 2a10 10 0 0 1 10 10"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          Analyzing…
        </span>
      ) : (
        label
      )}
    </button>
  );
}