import { useRef, useEffect, ReactNode } from "react";

interface DropdownProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  triggerRef?: React.RefObject<HTMLElement> | null;
  className?: string;
}

export default function Dropdown({
  isOpen,
  onClose,
  children,
  triggerRef,
  className = "",
}: DropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        (!triggerRef?.current ||
          !triggerRef.current.contains(event.target as Node))
      ) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className={`absolute top-full mt-5 w-full bg-white rounded-lg shadow-lg max-h-64 overflow-y-auto z-50 ${className}`}
    >
      {children}
    </div>
  );
}
