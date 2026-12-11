import { cn } from "@/lib/cn";

interface ArrowIconProps {
  variant?: "dark" | "light" | "muted";
  direction?: "forward" | "backward";
  className?: string;
}

const SRC_MAP = {
  dark: "/assets/icons/arrow-right-dark.svg",
  light: "/assets/icons/arrow-right-light.svg",
  muted: "/assets/icons/arrow-right-muted.svg",
} as const;

export function ArrowIcon({
  variant = "dark",
  direction = "forward",
  className,
}: ArrowIconProps) {
  return (
    <span
      className={cn(
        "relative inline-block size-6 shrink-0 transition-transform duration-300",
        direction === "forward" ? "rtl:rotate-180" : "rotate-180 rtl:rotate-0",
        className
      )}
      aria-hidden="true"
    >
      <img
        src={SRC_MAP[variant]}
        alt=""
        width={24}
        height={24}
        className="size-full object-contain"
      />
    </span>
  );
}
