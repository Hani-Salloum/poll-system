"use client";

interface RadioOption {
  label: string;
  value: string;
}

interface RadioProps {
  label?: string;
  labelPosition?: "top" | "right";
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  rtl?: boolean;
  name?: string;
  disabled?: boolean;
}

export function Radio({
  label,
  labelPosition = "top",
  options,
  value,
  onChange,
  error,
  rtl = false,
  name,
  disabled = false,
}: RadioProps) {
  const radioGroupId =
    name || `radio-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (optionValue: string) => {
    if (onChange && !disabled) {
      onChange(optionValue);
    }
  };

  const radioGroupElement = (
    <div
      className="flex flex-wrap gap-3 flex-1 justify-around"
      style={{
        direction: rtl ? "rtl" : "ltr",
        flexDirection: false ? "row" : "row-reverse",
      }}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className={`flex items-center gap-3 cursor-pointer ${
            disabled ? "opacity-50 cursor-not-allowed" : ""
          }`}
          style={{
            flexDirection: rtl ? "row" : "row-reverse",
            direction: rtl ? "rtl" : "ltr",
          }}
        >
          <input
            type="radio"
            name={radioGroupId}
            value={option.value}
            checked={value === option.value}
            onChange={() => handleChange(option.value)}
            disabled={disabled}
            className="w-4 h-4 text-input-bg focus:ring-0 focus:ring-offset-0 cursor-pointer disabled:cursor-not-allowed"
          />
          <span className="text-[#1A1A1A]">{option.label}</span>
        </label>
      ))}
    </div>
  );

  const labelElement = label ? (
    <label
      className="text-[18px] font-bold text-[#474747]"
      style={{ direction: rtl ? "rtl" : "ltr" }}
    >
      {label}
    </label>
  ) : null;

  if (!label) {
    return (
      <div className="flex flex-col gap-1">
        {radioGroupElement}
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>
    );
  }

  if (labelPosition === "right") {
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-6">
          {radioGroupElement}
          {labelElement}
        </div>
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {labelElement}
      {radioGroupElement}
      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
