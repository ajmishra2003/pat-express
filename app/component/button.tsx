
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  children?: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "dark";
  className?: string;
  showIcon?: boolean;
};

export default function Button({
  children = "Get in Touch",
  href = "/contact",
  variant = "primary",
  className = "",
  showIcon = true,
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[#17B1E7] text-white hover:bg-[#FFD600] hover:text-black",
    secondary:
      "bg-[#FFD600] text-black hover:bg-[#17B1E7] hover:text-white",
    outline:
      "border border-[#17B1E7] text-[#17B1E7] hover:bg-[#17B1E7] hover:text-white",
    dark: "bg-black text-white hover:bg-[#17B1E7]",
  };

  return (
    <Link
      href={href}
      className={`
        group inline-flex items-center justify-center gap-2
        rounded-full px-5 py-2.5
        text-xs font-semibold
        transition-all duration-300 ease-in-out
        hover:-translate-y-0.5
        ${variants[variant] || variants.primary}
        ${className}
      `}
    >
      <span>{children}</span>

      {showIcon && (
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight size={14} />
        </span>
      )}
    </Link>
  );
}
