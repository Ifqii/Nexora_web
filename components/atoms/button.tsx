"use client";

import React from "react";
import { cn } from "@/utils/cn"; // I'll assume a cn utility exists or create one

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  children: React.ReactNode;
}

export const Button = ({ variant = "primary", className, children, ...props }: ButtonProps) => {
  const baseStyles = "px-8 py-4 rounded-xl font-semibold transition-all duration-300 active:scale-95";
  
  const variants = {
    primary: "button-gradient-teal text-black hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(45,212,191,0.4)]",
    ghost: "bg-white/5 border border-white/10 hover:bg-white/10 text-white flex items-center gap-2",
  };

  return (
    <button 
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};
