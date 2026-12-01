import React, { Fragment } from "react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  MenuSection,
} from "@headlessui/react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";

export type DropdownVariant = "primary" | "secondary" | "outlined" | "ghost" | "danger";
export type DropdownColor = "blue" | "purple" | "teal" | "emerald" | "amber" | "rose" | "dark";
export type DropdownSize = "sm" | "md" | "lg";
export type DropdownPlacement =
  | "bottom-start"
  | "bottom-end"
  | "top-start"
  | "top-end"
  | "left-start"
  | "right-start";
export type DropdownWidth = "auto" | "sm" | "md" | "lg" | "xl" | "full";

export interface DropdownItemData {
  id?: string;
  label: React.ReactNode;
  description?: string;
  icon?: React.ReactNode | string;
  shortcut?: string;
  badge?: string;
  badgeColor?: "blue" | "emerald" | "amber" | "rose" | "purple";
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
  href?: string;
  dividerAfter?: boolean;
  section?: string;
}

export interface DropdownProps {
  trigger?: React.ReactNode;
  label?: string;
  variant?: DropdownVariant;
  color?: DropdownColor;
  size?: DropdownSize;
  icon?: React.ReactNode | string;
  showChevron?: boolean;
  placement?: DropdownPlacement;
  width?: DropdownWidth;
  items?: DropdownItemData[];
  children?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  menuClassName?: string;
}

const colorVariantMap: Record<
  DropdownColor,
  Record<DropdownVariant, string>
> = {
  blue: {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20",
    secondary: "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 border border-blue-200 dark:border-blue-800",
    outlined: "border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40",
    ghost: "text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-red-500/20",
  },
  emerald: {
    primary: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20",
    secondary: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-800",
    outlined: "border border-emerald-500 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40",
    ghost: "text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-red-500/20",
  },
  purple: {
    primary: "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-500/20",
    secondary: "bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/40 border border-purple-200 dark:border-purple-800",
    outlined: "border border-purple-500 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/40",
    ghost: "text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/40",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-red-500/20",
  },
  teal: {
    primary: "bg-teal-600 hover:bg-teal-700 text-white shadow-teal-500/20",
    secondary: "bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 hover:bg-teal-100 dark:hover:bg-teal-900/40 border border-teal-200 dark:border-teal-800",
    outlined: "border border-teal-500 text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40",
    ghost: "text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-red-500/20",
  },
  amber: {
    primary: "bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20",
    secondary: "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/40 border border-amber-200 dark:border-amber-800",
    outlined: "border border-amber-500 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40",
    ghost: "text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-red-500/20",
  },
  rose: {
    primary: "bg-rose-600 hover:bg-rose-700 text-white shadow-rose-500/20",
    secondary: "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/40 border border-rose-200 dark:border-rose-800",
    outlined: "border border-rose-500 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40",
    ghost: "text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-red-500/20",
  },
  dark: {
    primary: "bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 shadow-zinc-900/20",
    secondary: "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700",
    outlined: "border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800",
    ghost: "text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800",
    danger: "bg-red-600 hover:bg-red-700 text-white shadow-red-500/20",
  },
};

const sizeMap: Record<
  DropdownSize,
  { button: string; icon: string; chevron: string }
> = {
  sm: {
    button: "px-3 py-1.5 text-xs font-medium rounded-lg gap-1.5",
    icon: "w-3.5 h-3.5",
    chevron: "w-3.5 h-3.5",
  },
  md: {
    button: "px-4 py-2.5 text-sm font-medium rounded-xl gap-2",
    icon: "w-4 h-4",
    chevron: "w-4 h-4",
  },
  lg: {
    button: "px-5 py-3 text-base font-semibold rounded-xl gap-2.5",
    icon: "w-5 h-5",
    chevron: "w-5 h-5",
  },
};

const widthMap: Record<DropdownWidth, string> = {
  auto: "w-auto min-w-[180px]",
  sm: "w-44",
  md: "w-56",
  lg: "w-64",
  xl: "w-80",
  full: "w-full",
};

const badgeColorMap: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  purple: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
};

const placementMap: Record<DropdownPlacement, string> = {
  "bottom-end": "absolute right-0 top-full mt-2 origin-top-right",
  "bottom-start": "absolute left-0 top-full mt-2 origin-top-left",
  "top-end": "absolute right-0 bottom-full mb-2 origin-bottom-right",
  "top-start": "absolute left-0 bottom-full mb-2 origin-bottom-left",
  "left-start": "absolute right-full top-0 mr-2 origin-top-right",
  "right-start": "absolute left-full top-0 ml-2 origin-top-left",
};

const Dropdown = React.memo(function Dropdown({
  trigger,
  label = "Options",
  variant = "primary",
  color = "blue",
  size = "md",
  icon,
  showChevron = true,
  placement = "bottom-end",
  width = "md",
  items,
  children,
  disabled = false,
  className,
  menuClassName,
}: DropdownProps) {
  const currentSize = sizeMap[size] || sizeMap.md;
  const currentVariantClass =
    colorVariantMap[color]?.[variant] || colorVariantMap.blue.primary;

  const renderIcon = (iconItem?: React.ReactNode | string) => {
    if (!iconItem) return null;
    if (typeof iconItem === "string") {
      return <DynamicIcon name={iconItem as IconName} className={currentSize.icon} />;
    }
    return iconItem;
  };

  // Group items by section if applicable
  const groupedItems = React.useMemo(() => {
    if (!items) return null;
    const groups: { [key: string]: DropdownItemData[] } = {};
    items.forEach((item) => {
      const sectionKey = item.section || "default";
      if (!groups[sectionKey]) groups[sectionKey] = [];
      groups[sectionKey].push(item);
    });
    return groups;
  }, [items]);

  return (
    <Menu as="div" className={cn("relative inline-block text-left", className)}>
      {({ open }) => (
        <>
          {/* Menu Trigger Button */}
          {trigger ? (
            <MenuButton as={Fragment}>{trigger}</MenuButton>
          ) : (
            <MenuButton
              disabled={disabled}
              className={cn(
                "inline-flex items-center justify-center transition-all duration-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900 disabled:opacity-50 disabled:cursor-not-allowed select-none",
                currentVariantClass,
                currentSize.button
              )}
            >
              {icon && renderIcon(icon)}
              <span>{label}</span>
              {showChevron && (
                <ChevronDown
                  className={cn(
                    "transition-transform duration-200",
                    currentSize.chevron,
                    open && "rotate-180"
                  )}
                />
              )}
            </MenuButton>
          )}

          {/* Menu Dropdown Panel */}
          <MenuItems
            className={cn(
              "z-50 p-1.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-xl dark:shadow-2xl focus:outline-none transition-all duration-150 ease-out",
              placementMap[placement] || placementMap["bottom-end"],
              widthMap[width],
              menuClassName
            )}
          >
            {children ? (
              children
            ) : groupedItems ? (
              Object.entries(groupedItems).map(([sectionName, sectionItems], sIndex) => (
                <React.Fragment key={sectionName}>
                  {sectionName !== "default" && (
                    <div className="px-3 py-1.5 text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                      {sectionName}
                    </div>
                  )}
                  {sectionItems.map((item, idx) => (
                    <React.Fragment key={item.id || idx}>
                      <MenuItem disabled={item.disabled}>
                        {({ focus, disabled: itemDisabled }) => (
                          <button
                            type="button"
                            onClick={item.onClick}
                            disabled={itemDisabled}
                            className={cn(
                              "w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-xl transition-colors select-none text-left",
                              focus && !item.danger && "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100",
                              focus && item.danger && "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400",
                              !focus && item.danger && "text-red-600 dark:text-red-400",
                              !focus && !item.danger && "text-zinc-700 dark:text-zinc-300",
                              itemDisabled && "opacity-40 cursor-not-allowed"
                            )}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {item.icon && (
                                <span
                                  className={cn(
                                    "shrink-0",
                                    item.danger
                                      ? "text-red-500"
                                      : focus
                                      ? "text-zinc-900 dark:text-zinc-100"
                                      : "text-zinc-400 dark:text-zinc-500"
                                  )}
                                >
                                  {renderIcon(item.icon)}
                                </span>
                              )}
                              <div className="flex flex-col truncate">
                                <span className="truncate">{item.label}</span>
                                {item.description && (
                                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-normal truncate">
                                    {item.description}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 ml-3 shrink-0">
                              {item.badge && (
                                <span
                                  className={cn(
                                    "px-1.5 py-0.5 text-[10px] font-semibold rounded-md border",
                                    badgeColorMap[item.badgeColor || "blue"]
                                  )}
                                >
                                  {item.badge}
                                </span>
                              )}
                              {item.shortcut && (
                                <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-700">
                                  {item.shortcut}
                                </kbd>
                              )}
                            </div>
                          </button>
                        )}
                      </MenuItem>
                      {item.dividerAfter && (
                        <div className="my-1.5 h-px bg-zinc-200/80 dark:bg-zinc-800" />
                      )}
                    </React.Fragment>
                  ))}
                  {sIndex < Object.keys(groupedItems).length - 1 && (
                    <div className="my-1.5 h-px bg-zinc-200/80 dark:bg-zinc-800" />
                  )}
                </React.Fragment>
              ))
            ) : null}
          </MenuItems>
        </>
      )}
    </Menu>
  );
});

// Sub-components for declarative composition
export function DropdownHeader({
  name,
  email,
  avatar,
  className,
}: {
  name: string;
  email?: string;
  avatar?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("px-3 py-2.5 mb-1 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-800 flex items-center gap-3", className)}>
      {avatar && <div className="shrink-0">{avatar}</div>}
      <div className="flex flex-col truncate">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">{name}</span>
        {email && <span className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{email}</span>}
      </div>
    </div>
  );
}

export function DropdownItem({
  children,
  onClick,
  disabled = false,
  danger = false,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  className?: string;
}) {
  return (
    <MenuItem disabled={disabled}>
      {({ focus }) => (
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          className={cn(
            "w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl transition-colors select-none text-left",
            focus && !danger && "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100",
            focus && danger && "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400",
            !focus && danger && "text-red-600 dark:text-red-400",
            !focus && !danger && "text-zinc-700 dark:text-zinc-300",
            disabled && "opacity-40 cursor-not-allowed",
            className
          )}
        >
          {children}
        </button>
      )}
    </MenuItem>
  );
}

export function DropdownDivider({ className }: { className?: string }) {
  return <div className={cn("my-1.5 h-px bg-zinc-200/80 dark:bg-zinc-800", className)} />;
}

export function DropdownSection({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <MenuSection className="py-1">
      {title && (
        <div className="px-3 py-1 text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
          {title}
        </div>
      )}
      {children}
    </MenuSection>
  );
}

export default Dropdown;