"use client";

import React from "react";
import { cn } from "@/utils/cn";

export const GradientText = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span className={cn("text-gradient-teal", className)}>{children}</span>
  );
};
