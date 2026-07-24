"use client";
import React, { ReactNode, CSSProperties } from "react";

interface TypographyProps {
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "body1" | "body2";
  children: ReactNode;
  style?: CSSProperties;
}

const Typography: React.FC<TypographyProps> = ({
  variant,
  children,
  style,
}) => {
  let classes = "";

  switch (variant) {
    case "h1":
      classes = "text-7xl ";
      break;
    case "h2":
      classes = "text-6xl";
      break;
    case "h3":
      classes = "text-4xl";
      break;
    case "h4":
      classes = "text-3xl";
      break;
    case "h5":
      classes = "text-2xl";
      break;
    case "h6":
      classes = "text-2x0";
      break;
    case "body1":
      classes = "text-base";
      break;
    case "body2":
      classes = "text-sm ";
      break;
    default:
      classes = "text-base font-normal";
  }

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
};

export default Typography;
