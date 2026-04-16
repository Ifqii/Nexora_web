"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Play } from "lucide-react";
import { Button } from "@/components/atoms/button";

export const HeroActions = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98],
      },
    },
  };

  return (
    <motion.div
      className="flex flex-col sm:flex-row items-center justify-center gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <Button variant="primary">Jelajahi Atelier Kami</Button>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Button variant="ghost">
          Lihat Showreel
          <div className="flex items-center justify-center w-6 h-6 rounded-full border border-white/20 group-hover:bg-white/20 transition-all">
            <Play size={12} className="fill-white translate-x-px" />
          </div>
        </Button>
      </motion.div>
    </motion.div>
  );
};
