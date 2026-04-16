"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { GradientText } from "@/components/atoms/gradient-text";
import { HeroActions } from "@/components/molecules/hero-actions";
import { BackgroundBlobs } from "@/components/molecules/background-blobs";

export const HeroSection = () => {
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
        ease: [1, 0.47, 0.32, 0.98],
      },
    },
  };

  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen px-4 text-center overflow-hidden">
      {/* Background blobs sekarang terperangkap di dalam section ini saja */}
      <BackgroundBlobs />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto z-10"
      >
        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.1]"
        >
          Arsitektur Digital <GradientText>Masa Depan</GradientText>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg lg:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
        >
          Nexora adalah studio IT premium di mana rekayasa presisi bertemu
          dengan estetika minimalis. Kami membangun infrastruktur yang hidup.
        </motion.p>

        {/* Buttons */}
        <motion.div variants={itemVariants}>
          <HeroActions />
        </motion.div>
      </motion.div>
    </section>
  );
};
