import type { ComponentProps } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function Button({
  className,
  variant = "primary",
  ...props
}: ComponentProps<"button"> & { variant?: "primary" | "ghost" }) {
  return (
    <button
      className={twMerge(
        clsx("button", variant === "ghost" && "ghost", className),
      )}
      {...props}
    />
  );
}
