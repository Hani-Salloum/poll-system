interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelPosition?: "top" | "right";
  error?: string;
  rtl?: boolean;
  width?: string;
}

export function Input({
  label,
  labelPosition = "top",
  error,
  className = "",
  id,
  rtl = false,
  width,
  ...props
}: InputProps) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  const inputElement = (
    <input
      id={inputId}
      className={`
        w-full
        px-3 py-5 
        flex-1
        bg-input-bg 
        rounded-sm
        border-0
        text-gray-900
        placeholder:text-gray-500
        focus:outline-none focus:ring-0 focus:ring-gray-400 focus:border-transparent
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-all
        ${className}
      `}
      style={{ direction: rtl ? "rtl" : "ltr" }}
      {...props}
    />
  );

  const labelElement = (
    <label
      htmlFor={inputId}
      className="text-[18px] font-bold text-[#474747]"
      style={{ direction: rtl ? "rtl" : "ltr" }}
    >
      {label}
    </label>
  );

  if (!label) {
    return (
      <div className={`flex flex-col gap-1`} style={{ width: width || "100%" }}>
        {inputElement}
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>
    );
  }

  if (labelPosition === "right") {
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-4">
          {inputElement}
          {labelElement}
        </div>
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {labelElement}
      {inputElement}
      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
