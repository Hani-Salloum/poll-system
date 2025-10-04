import React from "react";

interface ButtonProps {
  onClick: () => void;
  title: string;
}

export default function Button({ onClick, title }: ButtonProps) {
  return (
    <button
      className="w-full cursor-pointer py-4 flex items-center justify-center bg-primary text-white"
      onClick={onClick}
    >
      {title}
    </button>
  );
}
