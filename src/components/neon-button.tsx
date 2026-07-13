"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

type NeonButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
};

export function NeonButton({ children, href, onClick, variant = "primary", className = "" }: NeonButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-roseglow via-nebula to-aurora text-white shadow-glow"
      : "border border-white/18 bg-white/8 text-white";
  const content = (
    <motion.span
      whileTap={{ scale: 0.97 }}
      className={`inline-flex min-h-12 w-full items-center justify-center rounded-2xl px-5 text-sm font-semibold ${styles} ${className}`}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <Link href={href} className="block min-h-12">{content}</Link>;
  }

  return (
    <button type="button" onClick={onClick} className="w-full">
      {content}
    </button>
  );
}
