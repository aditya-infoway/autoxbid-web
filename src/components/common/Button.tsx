import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import { cn } from "@/lib/utils";
interface ButtonProps {
  icon?: string;
  customClass?: string;
  iconPosition?: "left" | "right";
  variant?:
    | "primary"
    | "secondary"
    | "outlined"
    | "ghost"
    | "danger"
    | "success";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  iconOnly?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  children?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

type Variant = {
  primary: string;
  secondary: string;
  outlined: string;
  ghost: string;
  danger: string;
  success: string;
};

type SizeWithIcon = {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
};

const Button = (props: ButtonProps) => {
  const {
    icon = null,
    customClass = null,
    iconPosition = "left",
    type = "button",
    variant = "primary",
    size = "md",
    iconOnly = false,
    fullWidth = false,
    disabled = false,
    loading = false,
    children,
  } = props;

  const ICON_POSITION = {
    LEFT: "left",
    RIGHT: "right",
  };

  const variantClass: Variant = {
    primary:
      "bg-gradient-to-br from-blue-500 to-blue-800 hover:from-blue-600 hover:to-blue-900 focus:ring-blue-700 text-white",
    secondary:
      "bg-gradient-to-br from-gray-500 to-gray-800 hover:from-gray-600 hover:to-gray-900 focus:ring-gray-700 text-white",
    outlined:
      "bg-transparent border border-gray-700 focus:ring-gray-700 text-gray-700 dark:text-gray-100",
    ghost:
      "bg-transparent hover:bg-gray-100 focus:ring-gray-700 text-gray-700 dark:text-gray-100 hover:text-gray-700",
    danger:
      "bg-gradient-to-br from-red-500 to-red-800 hover:from-red-600 hover:to-red-900 focus:ring-red-700 text-white",
    success:
      "bg-gradient-to-br from-green-500 to-green-800 hover:from-green-600 hover:to-green-900 focus:ring-green-700 text-white",
  };

  const sizeClass: SizeWithIcon = {
    xs: "h-7 px-2.5 text-xs rounded-md gap-1.5",
    sm: "h-8 px-3 text-sm rounded-md gap-2",
    md: "h-10 px-4 text-sm rounded-md gap-2",
    lg: "h-11 px-5 text-base rounded-lg gap-2.5",
    xl: "h-12 px-6 text-base rounded-xl gap-2.5",
  };

  const iconOnlyClass: SizeWithIcon = {
    xs: "size-7 rounded-md",
    sm: "size-8 rounded-md",
    md: "size-10 rounded-md",
    lg: "size-11 rounded-lg",
    xl: "size-12 rounded-xl",
  };

  const baseClassVariant = cn(
    "cursor-pointer inline-flex items-center justify-center font-medium shadow-md whitespace-nowrap",
    "transition-colors duration-200 ease-out",
    !disabled ? "active:scale-[0.97] active:translate-y-px" : "",
    "disabled:cursor-not-allowed disabled:opacity-60",
    "outline-none focus:ring-1 focus:ring-opacity-20",
    variantClass[variant],
    iconOnly ? iconOnlyClass[size] : sizeClass[size],
    fullWidth ? "w-full" : "",
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) {
      return;
    }

    props.onClick?.(event);
  };
  return (
    <>
      <button
        type={type}
        disabled={disabled}
        aria-busy={loading}
        className={baseClassVariant + " " + customClass}
        onClick={handleClick}
      >
        {loading && (
          <span
            className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
            aria-hidden="true"
          />
        )}

        {!loading && icon && iconPosition === ICON_POSITION.LEFT && (
          <DynamicIcon
            name={icon as IconName}
            size={16}
            strokeWidth={2}
            aria-hidden="true"
          />
        )}

        {!iconOnly && children}

        {!loading && icon && iconPosition === ICON_POSITION.RIGHT && (
          <DynamicIcon
            name={icon as IconName}
            size={16}
            strokeWidth={2}
            aria-hidden="true"
          />
        )}
      </button>
    </>
  );
};

export default Button;
