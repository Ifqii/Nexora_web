"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface FeatureBlockProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export const FeatureBlock = ({
  icon: Icon,
  title,
  description,
  delay = 0,
}: FeatureBlockProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0, delay }}
      whileHover={{ y: -10 }}
      className="flex flex-col gap-6 p-4 rounded-xl transition-all duration-300 group border border-gray-300"
    >
      <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-nexora-teal group-hover:bg-nexora-teal group-hover:text-white transition-colors duration-300">
        <Icon size={24} strokeWidth={1.5} />
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">
          {title}
        </h3>
        <p className="text-gray-500 leading-relaxed font-light">
          {description}
        </p>
      </div>
    </motion.div>
  );
};
