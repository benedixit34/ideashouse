"use client";
import { ReactNode } from "react";

// components/Button.js
interface ButtonProps {
  children: ReactNode;
  size?: "medium" | "large" | "small";
  mt?: number | string;
  mb?: number | string;
  ml?: number | string;
  mr?: number | string;
  color?: string;
  fw?: string | number;
  fs?: string | number;
  onClick?: () => void;
  borderRadius?: number;
  icon?: any;
  iconDirection?: "left" | "right";
  variant?: "contained" | "text" | "outlined";
}
const Button = ({
  children,
  size = "medium",
  mb,
  ml,
  mr,
  mt,
  color,
  onClick,
  borderRadius,
  variant = "contained",
  fw,
  fs = 14,
  icon,
  iconDirection = "left",
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      style={{
        fontSize: fs,
        marginTop: mt,
        marginBottom: mb,
        gap: 9,
        marginLeft: ml,
        marginRight: mr,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        color: color,
        border: variant === "outlined" ? "1px solid #fff " : "",
        paddingLeft: variant === "text" ? 0 : 30,
        paddingRight: variant === "text" ? 0 : 30,
        fontWeight: fw,

        minWidth: size === "small" ? 100 : size == "medium" ? 170 : 200,
        height: size === "small" ? 40 : size == "medium" ? 50 : 50,
        background: variant === "contained" ? "#FFCB28 " : "",
        borderRadius: borderRadius || 0,
      }}
      className=" hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-300 ease-in-out"
    >
      {icon && iconDirection === "left" && <>{icon}</>}
      {children}
      {icon && iconDirection === "right" && <>{icon}</>}
    </button>
  );
};

export default Button;
