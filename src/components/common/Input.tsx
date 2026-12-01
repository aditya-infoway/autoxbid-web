import React, { useState } from "react";
import { cn } from "@/lib/utils";
import Label, { type LabelSize } from "@/components/common/Label";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";

export type InputVariant = "outlined" | "standard" | "filled" | "static";
export type InputSize = "sm" | "md" | "lg";
export type InputColor = "blue" | "purple" | "teal" | "emerald" | "amber" | "red" | "dark";
export type LabelPlacement = "outside" | "floating";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  variant?: InputVariant;
  inputSize?: InputSize;
  size?: InputSize; // alias for inputSize
  color?: InputColor;
  label?: React.ReactNode;
  labelPlacement?: LabelPlacement;
  required?: boolean;
  optional?: boolean;
  leftIcon?: React.ReactNode | string;
  rightIcon?: React.ReactNode | string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  error?: boolean | string;
  errorMessage?: string;
  success?: boolean | string;
  successMessage?: string;
  helperText?: string;
  fullWidth?: boolean;
  containerClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = "outlined",
      inputSize,
      size = "md",
      color = "blue",
      label,
      labelPlacement = "outside",
      required = false,
      optional = false,
      leftIcon,
      rightIcon,
      prefix,
      suffix,
      error,
      errorMessage,
      success,
      successMessage,
      helperText,
      fullWidth = true,
      className,
      containerClassName,
      disabled,
      id,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      placeholder,
      type = "text",
      ...props
    },
    ref
  ) => {
    const effectiveSize = inputSize || size;
    const inputId = id || (typeof label === "string" ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    const [isFocused, setIsFocused] = useState(false);
    const [internalValue, setInternalValue] = useState(value !== undefined ? value : defaultValue || "");

    const hasValue = (value !== undefined ? value : internalValue) !== "" && (value !== undefined ? value : internalValue) !== undefined;
    const isFloating = labelPlacement === "floating" && variant !== "standard";

    const hasError = Boolean(error);
    const errorText = typeof error === "string" ? error : errorMessage;

    const hasSuccess = Boolean(success) && !hasError;
    const successText = typeof success === "string" ? success : successMessage;

    // Focus & Blur Handlers
    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (value === undefined) {
        setInternalValue(e.target.value);
      }
      onChange?.(e);
    };

    // Color Maps for Focus Ring & Border
    const focusColorClasses: Record<InputColor, { border: string; ring: string; focusWithin: string }> = {
      blue: {
        border: "border-blue-500 dark:border-blue-400",
        ring: "ring-blue-500/20 dark:ring-blue-400/20",
        focusWithin: "focus-within:border-blue-500 focus-within:ring-blue-500/20 dark:focus-within:border-blue-400 dark:focus-within:ring-blue-400/20",
      },
      purple: {
        border: "border-purple-500 dark:border-purple-400",
        ring: "ring-purple-500/20 dark:ring-purple-400/20",
        focusWithin: "focus-within:border-purple-500 focus-within:ring-purple-500/20 dark:focus-within:border-purple-400 dark:focus-within:ring-purple-400/20",
      },
      teal: {
        border: "border-teal-500 dark:border-teal-400",
        ring: "ring-teal-500/20 dark:ring-teal-400/20",
        focusWithin: "focus-within:border-teal-500 focus-within:ring-teal-500/20 dark:focus-within:border-teal-400 dark:focus-within:ring-teal-400/20",
      },
      emerald: {
        border: "border-emerald-500 dark:border-emerald-400",
        ring: "ring-emerald-500/20 dark:ring-emerald-400/20",
        focusWithin: "focus-within:border-emerald-500 focus-within:ring-emerald-500/20 dark:focus-within:border-emerald-400 dark:focus-within:ring-emerald-400/20",
      },
      amber: {
        border: "border-amber-500 dark:border-amber-400",
        ring: "ring-amber-500/20 dark:ring-amber-400/20",
        focusWithin: "focus-within:border-amber-500 focus-within:ring-amber-500/20 dark:focus-within:border-amber-400 dark:focus-within:ring-amber-400/20",
      },
      red: {
        border: "border-red-500 dark:border-red-400",
        ring: "ring-red-500/20 dark:ring-red-400/20",
        focusWithin: "focus-within:border-red-500 focus-within:ring-red-500/20 dark:focus-within:border-red-400 dark:focus-within:ring-red-400/20",
      },
      dark: {
        border: "border-zinc-800 dark:border-zinc-200",
        ring: "ring-zinc-800/20 dark:ring-zinc-200/20",
        focusWithin: "focus-within:border-zinc-800 focus-within:ring-zinc-800/20 dark:focus-within:border-zinc-200 dark:focus-within:ring-zinc-200/20",
      },
    };

    const floatingLabelColors: Record<InputColor, string> = {
      blue: "text-blue-600 dark:text-blue-400",
      purple: "text-purple-600 dark:text-purple-400",
      teal: "text-teal-600 dark:text-teal-400",
      emerald: "text-emerald-600 dark:text-emerald-400",
      amber: "text-amber-600 dark:text-amber-400",
      red: "text-red-600 dark:text-red-400",
      dark: "text-zinc-900 dark:text-zinc-100",
    };

    // Size Classes
    const sizeClasses: Record<InputSize, { container: string; text: string; icon: number; padding: string }> = {
      sm: { container: "h-8 text-xs", text: "text-xs", icon: 14, padding: "px-2.5" },
      md: { container: "h-10 text-sm", text: "text-sm", icon: 16, padding: "px-3" },
      lg: { container: "h-12 text-base", text: "text-base", icon: 18, padding: "px-4" },
    };

    const mapSizeToLabelSize: Record<InputSize, LabelSize> = {
      sm: "xs",
      md: "sm",
      lg: "md",
    };

    // Variant Container Styling
    const getVariantClasses = () => {
      if (hasError) {
        return cn(
          "border-red-500 text-red-900 dark:text-red-100 bg-red-50/20 dark:bg-red-950/20 focus-within:border-red-500 focus-within:ring-red-500/20",
          isFocused && "border-red-500 ring-red-500/20"
        );
      }
      if (hasSuccess) {
        return cn(
          "border-emerald-500 text-emerald-900 dark:text-emerald-100 bg-emerald-50/20 dark:bg-emerald-950/20 focus-within:border-emerald-500 focus-within:ring-emerald-500/20",
          isFocused && "border-emerald-500 ring-emerald-500/20"
        );
      }

      const activeColor = focusColorClasses[color] || focusColorClasses.blue;

      switch (variant) {
        case "standard":
          return cn(
            "border-b border-t-0 border-x-0 rounded-none bg-transparent px-0 focus-within:ring-0",
            isFocused
              ? activeColor.border
              : cn("border-zinc-300 dark:border-zinc-700", activeColor.focusWithin)
          );
        case "filled":
          return cn(
            "border bg-zinc-100/80 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-800",
            isFocused
              ? cn("bg-white dark:bg-zinc-900", activeColor.border, activeColor.ring)
              : cn("border-zinc-200/80 dark:border-zinc-700/80 focus-within:bg-white dark:focus-within:bg-zinc-900", activeColor.focusWithin)
          );
        case "static":
          return cn(
            "border hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50",
            isFocused
              ? cn("bg-transparent", activeColor.border, activeColor.ring)
              : cn("border-transparent bg-transparent", activeColor.focusWithin)
          );
        case "outlined":
        default:
          return cn(
            "border bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100",
            isFocused
              ? cn(activeColor.border, activeColor.ring)
              : cn("border-zinc-300 dark:border-zinc-700", activeColor.focusWithin)
          );
      }
    };

    const renderIcon = (icon: React.ReactNode | string, iconSize: number) => {
      if (!icon) return null;
      if (typeof icon === "string") {
        return <DynamicIcon name={icon as IconName} size={iconSize} className="shrink-0 text-zinc-400 dark:text-zinc-500" />;
      }
      return icon;
    };

    return (
      <div className={cn("flex flex-col gap-1.5", fullWidth ? "w-full" : "w-auto min-w-[200px]", containerClassName)}>
        {/* Outside Label */}
        {label && labelPlacement === "outside" && (
          <Label
            htmlFor={inputId}
            size={mapSizeToLabelSize[effectiveSize]}
            required={required}
            optional={optional}
            disabled={disabled}
            variant={hasError ? "danger" : hasSuccess ? "success" : "default"}
          >
            {label}
          </Label>
        )}

        {/* Input Wrapper Container */}
        <div
          className={cn(
            "relative flex items-center transition-all duration-200",
            variant !== "standard" && "rounded-lg",
            sizeClasses[effectiveSize].container,
            getVariantClasses(),
            variant !== "standard" && (isFocused ? "ring-2" : "focus-within:ring-2"),
            disabled && "opacity-50 cursor-not-allowed bg-zinc-100 dark:bg-zinc-800/50 pointer-events-none"
          )}
        >
          {/* Prefix */}
          {prefix && (
            <div className="flex items-center pl-3 text-zinc-500 dark:text-zinc-400 font-medium select-none shrink-0">
              {prefix}
            </div>
          )}

          {/* Left Icon */}
          {leftIcon && (
            <div className="flex items-center pl-3 shrink-0">
              {renderIcon(leftIcon, sizeClasses[effectiveSize].icon)}
            </div>
          )}

          {/* Floating Label inside input */}
          {label && isFloating && (
            <label
              htmlFor={inputId}
              className={cn(
                "absolute left-3 transition-all duration-200 pointer-events-none select-none origin-left",
                isFocused || hasValue
                  ? "-top-2.5 text-[10px] px-1 bg-white dark:bg-zinc-900 rounded font-medium z-10"
                  : "top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 text-sm",
                isFocused && (hasError ? "text-red-500" : hasSuccess ? "text-emerald-500" : floatingLabelColors[color])
              )}
            >
              {label}
              {required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
          )}

          {/* Core Input Element */}
          <input
            ref={ref}
            id={inputId}
            type={type}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={disabled}
            placeholder={isFloating && !isFocused && !hasValue ? "" : placeholder}
            className={cn(
              "w-full h-full bg-transparent outline-none focus:outline-none focus:ring-0 placeholder:text-zinc-400 dark:placeholder:text-zinc-500",
              sizeClasses[effectiveSize].padding,
              sizeClasses[effectiveSize].text,
              leftIcon && "pl-2",
              rightIcon && "pr-2",
              prefix && "pl-1.5",
              suffix && "pr-1.5",
              className
            )}
            {...props}
          />

          {/* Right Icon or Status Indicator */}
          {hasError ? (
            <div className="flex items-center pr-3 shrink-0 text-red-500">
              <AlertCircle size={sizeClasses[effectiveSize].icon} />
            </div>
          ) : hasSuccess ? (
            <div className="flex items-center pr-3 shrink-0 text-emerald-500">
              <CheckCircle2 size={sizeClasses[effectiveSize].icon} />
            </div>
          ) : rightIcon ? (
            <div className="flex items-center pr-3 shrink-0">
              {renderIcon(rightIcon, sizeClasses[effectiveSize].icon)}
            </div>
          ) : null}

          {/* Suffix */}
          {suffix && (
            <div className="flex items-center pr-3 text-zinc-500 dark:text-zinc-400 font-medium select-none shrink-0">
              {suffix}
            </div>
          )}
        </div>

        {/* Helper Text / Validation Feedback */}
        {hasError && errorText ? (
          <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1 mt-0.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errorText}</span>
          </p>
        ) : hasSuccess && successText ? (
          <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{successText}</span>
          </p>
        ) : helperText ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
