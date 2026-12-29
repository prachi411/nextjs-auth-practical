import type { ComponentProps } from "react";
import { Spinner } from "./Spinner";

type ButtonProps = ComponentProps<"button"> & {
  isLoading?: boolean;
};

export function Button({
  isLoading = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {isLoading && <Spinner className="h-4 w-4" />}
      {children}
    </button>
  );
}