import type React from "react"

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string
  placeholder?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  error?: string | undefined
};

export function Input({
  label,
  placeholder,
  value,
  onChange,
  disabled,
  error,
  ...rest
}: InputProps) {
  return (
    <div className="mb-4 group">
      <label
        className="
          block text-xs mb-1 
          text-gray-400 
          transition-colors
          group-focus-within:text-blue-base
        "
      >
        {label.toUpperCase()}
      </label>

      <input
        {...rest}
        disabled={disabled}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full bg-gray-100 border border-gray-300 rounded-md 
          p-3 text-sm text-gray-600 
          placeholder-gray-400
          transition-all
          focus:outline-none focus:ring-2 focus:ring-blue-base focus:border-blue-base
          disabled:opacity-60 disabled:cursor-not-allowed
        "
      />

      {error && (
        <p className="text-xs text-danger mt-1">{error}</p>
      )}
    </div>
  );
}
