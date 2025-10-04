import { Icon } from "@iconify/react";

interface ButtonProps {
  onClick: () => void;
  title: string;
  variant: "main" | "light";
  disabled?: boolean;
  loading?: boolean;
}

export default function Button({
  onClick,
  title,
  variant,
  disabled = false,
  loading = false,
}: ButtonProps) {
  return (
    <button
      className={`w-fit ${
        disabled ? "opacity-50" : ""
      } cursor-pointer rounded-2xl py-2 px-3 text-sm flex items-center justify-center ${
        variant === "main" ? "bg-primary" : "bg-gray-200"
      } text-${variant === "main" ? "white" : "primary"}`}
      onClick={onClick}
      disabled={disabled}
    >
      {loading ? <Icon icon={"lucide:loader"} className="size-6" /> : title}
    </button>
  );
}
