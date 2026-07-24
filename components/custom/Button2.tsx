import React, { ButtonHTMLAttributes, ReactNode } from "react";

interface TailwindButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  children: ReactNode;
}

function Button2({
  children,
  variant = "primary",
  className,
  ...props
}: TailwindButtonProps) {
  // Determine button styles based on variant
  let buttonClasses =
    "inline-block px-4 py-2 rounded-md font-semibold transition duration-300 ease-in-out";
  let textClasses = "text-white";

  if (variant === "primary") {
    buttonClasses += " bg-blue-500 hover:bg-blue-600";
  } else if (variant === "secondary") {
    buttonClasses += " bg-gray-500 hover:bg-gray-600";
  } else if (variant === "danger") {
    buttonClasses += " bg-red-500 hover:bg-red-600";
  }

  // Combine with additional classes if provided
  if (className) {
    buttonClasses += " " + className;
  }

  return (
    <button className={buttonClasses} {...props}>
      <span className={textClasses}>{children}</span>
    </button>
  );
}

export default Button2;
