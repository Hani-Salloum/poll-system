"use client";

import type React from "react";

import { useState } from "react";

interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  labelPosition?: "top" | "right";
  error?: string;
  rtl?: boolean;
}

export function PasswordInput({
  label,
  labelPosition = "top",
  error,
  className = "",
  id,
  rtl = false,
  ...props
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || `password-${Math.random().toString(36).substr(2, 9)}`;

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const inputElement = (
    <div className="relative flex-1">
      <input
        id={inputId}
        type={showPassword ? "text" : "password"}
        className={`
          w-full
          px-3 py-5 
          ${rtl ? "pl-12 pr-3" : "pr-12 pl-3"}
          bg-[#F5F7F8] 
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
      <button
        type="button"
        onClick={togglePasswordVisibility}
        className={`absolute top-1/2 -translate-y-1/2 ${
          rtl ? "left-3" : "right-3"
        } text-gray-500 hover:text-gray-700 transition-colors`}
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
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
      <div className="flex flex-col gap-1">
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
