import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-7 py-3.5 rounded-btn font-body font-medium text-[15px] transition-all duration-300 ease-out";

  const styles =
    variant === "primary"
      ? "bg-navy text-white hover:bg-accent"
      : "bg-white text-navy border border-navy hover:bg-navy hover:text-white";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
