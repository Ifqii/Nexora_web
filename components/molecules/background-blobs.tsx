"use client";

import React from "react";

export const BackgroundBlobs = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-black">
      <div className="absolute top-[-15%] left-[-15%] w-[60%] h-[60%] rounded-full bg-brand-teal blur-[150px] animate-blob opacity-60" />
      <div className="absolute top-[30%] right-[-10%] w-[55%] h-[55%] rounded-full bg-brand-dark blur-[150px] animate-blob opacity-50" />
      <div className="absolute bottom-[-15%] left-[10%] w-[50%] h-[50%] rounded-full bg-brand-teal blur-[150px] animate-blob opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-brand-dark/20 blur-[150px]" />
    </div>
  );
};
