import { cn } from "@/lib/utils";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
  placeholder?: string;
};

export default function Select({
  label,
  options,
  error,
  className,
  id,
  placeholder,
  ...props
}: SelectProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-earth-700"
      >
        {label}
        {props.required && <span className="text-alert-600 ml-0.5">*</span>}
      </label>
      <select
        id={inputId}
        className={cn(
          "w-full rounded-md border border-sand-200 bg-white px-4 py-2.5 text-earth-700 focus:border-bush-600 focus:outline-none focus:ring-1 focus:ring-bush-600",
          error && "border-alert-600 focus:border-alert-600 focus:ring-alert-600",
          className
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-sm text-alert-600">{error}</p>}
    </div>
  );
}
