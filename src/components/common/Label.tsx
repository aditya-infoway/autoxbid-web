"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";

export type LabelVariant = "default" | "muted" | "primary" | "danger" | "success" | "warning";
export type LabelSize = "xs" | "sm" | "md" | "lg";
export type LabelWeight = "normal" | "medium" | "semibold" | "bold";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children?: React.ReactNode;
  text?: string;
  variant?: LabelVariant;
  size?: LabelSize;
  weight?: LabelWeight;
  required?: boolean;
  optional?: boolean;
  helperText?: string;
  tooltip?: string;
  disabled?: boolean;
  className?: string;
}

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  (
    {
      children,
      text,
      variant = "default",
      size = "sm",
      weight = "medium",
      required = false,
      optional = false,
      helperText,
      tooltip,
      disabled = false,
      className,
      htmlFor,
      ...props
    },
    ref
  ) => {
    const variantClasses: Record<LabelVariant, string> = {
      default: "text-zinc-700 dark:text-zinc-200",
      muted: "text-zinc-500 dark:text-zinc-400",
      primary: "text-blue-600 dark:text-blue-400",
      danger: "text-red-600 dark:text-red-400",
      success: "text-emerald-600 dark:text-emerald-400",
      warning: "text-amber-600 dark:text-amber-400",
    };

    const sizeClasses: Record<LabelSize, string> = {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
    };

    const weightClasses: Record<LabelWeight, string> = {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    };

    const labelContent = children || text;

    return (
      <div className={cn("inline-flex flex-col gap-0.5", disabled && "opacity-60 cursor-not-allowed")}>
        <label
          ref={ref}
          htmlFor={htmlFor}
          className={cn(
            "inline-flex items-center gap-1 select-none leading-snug cursor-pointer",
            variantClasses[variant],
            sizeClasses[size],
            weightClasses[weight],
            disabled && "cursor-not-allowed",
            className
          )}
          {...props}
        >
          <span>{labelContent}</span>

          {required && (
            <span className="text-red-500 font-semibold ml-0.5" title="Required field">
              *
            </span>
          )}

          {optional && (
            <span className="text-zinc-400 dark:text-zinc-500 text-xs font-normal ml-1">
              (Optional)
            </span>
          )}

          {tooltip && (
            <span className="group relative inline-flex items-center ml-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
              <Info className="w-3.5 h-3.5" />
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block w-max max-w-xs px-2 py-1 bg-zinc-900 text-white text-[11px] font-normal rounded shadow-md z-50 pointer-events-none">
                {tooltip}
              </span>
            </span>
          )}
        </label>

        {helperText && (
          <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-normal">
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Label.displayName = "Label";

export default Label;