"use client";

import React from "react";
import { cn } from "@/utils/cn";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <span
      className={cn("text-xl font-bold tracking-tight text-white", className)}
    >
      nexora
    </span>
  );
};
