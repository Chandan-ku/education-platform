"use client";

import React from "react";

const variants = {
  primary: "btn primary",
  secondary: "btn secondary",
  ghost: "btn ghost",
};

const sizes = {
  md: "",
  sm: "sm",
};

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  className = "",
  type = "button",
  disabled,
  ...rest
}) => {
  const variantClass = variants[variant];
  const sizeClass = sizes[size];

  return (
    <button
      className={`${variantClass} ${sizeClass} ${className}`.trim()}
      type={type}
      disabled={disabled}
      aria-disabled={disabled}
      {...rest}
    >
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </button>
  );
};

export default Button;
