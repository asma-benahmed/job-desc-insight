import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type Option = { value: string; label: string };

type SelectFieldProps = Readonly<{
  label: string;
  options: Option[];
  error?: FieldError;
  register: UseFormRegisterReturn;
}>;

export function ControlledSelectField({
  label,
  options,
  error,
  register,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col mb-4">
      <label htmlFor={register.name} className="mb-2 font-semibold">
        {label}
      </label>
      <select
        {...register}
        id={register.name}
        className={`cursor-pointer border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span className="text-red-500 mt-1 text-sm">{error.message}</span>
      )}
    </div>
  );
}
