"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
}

export const NavLink = ({ href, children, isActive }: NavLinkProps) => {
  return (
    <Link
      href={href}
      className={cn(
        "relative text-sm font-medium transition-colors hover:text-white/80",
        isActive ? "text-nexora-teal" : "text-white/60",
      )}
    >
      {children}
      {isActive && (
        <span className="absolute -bottom-[18px] left-0 w-full h-[2px] bg-nexora-teal" />
      )}
    </Link>
  );
};
