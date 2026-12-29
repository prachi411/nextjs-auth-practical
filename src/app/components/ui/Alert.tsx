import type { ComponentProps } from "react";

type AlertProps = ComponentProps<"div"> & {
  variant: "success" | "error";
};

const styles: Record<AlertProps["variant"], string> = {
  success: "border-green-300 bg-green-50 text-green-800",
  error: "border-red-300 bg-red-50 text-red-800",
};

export function Alert({ variant, className = "", ...props }: AlertProps) {
  return (
    <div
      {...props}
      role={variant === "error" ? "alert" : "status"}
      className={`rounded-md border px-4 py-3 text-sm ${styles[variant]} ${className}`}
    />
  );
}