import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type TextAreaFieldProps = Readonly<{
  label: string;
  error?: FieldError;
  register: UseFormRegisterReturn;
  placeholder?: string;
}>;

export function ControlledTextAreaField({
  label,
  error,
  register,
  placeholder,
}: TextAreaFieldProps) {
  return (
    <div className="flex flex-col mb-4">
      <label htmlFor={register.name} className="mb-2 font-semibold">
        {label}
      </label>
      <textarea
        {...register}
        id={register.name}
        placeholder={placeholder}
        className={`border rounded-md p-3 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        rows={6}
      />
      {error && (
        <span className="text-red-500 mt-1 text-sm">{error.message}</span>
      )}
    </div>
  );
}
