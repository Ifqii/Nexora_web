"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, MessageSquareText } from "lucide-react";

export const AboutUs = () => {
  const visiPoints = [
    "Be the global catalyst for digital transformation.",
    "Drive sustainable and innovative engineering.",
    "Curate high-fidelity luxury technology.",
  ];

  const misiPoints = [
    "Deliver high-performance and secure solutions.",
    "Empower businesses to scale infinitely.",
    "Prioritize user-centric engineering and elite performance.",
  ];

  return (
    <section className="relative w-full bg-[#f8f9fa] py-24 md:py-32 px-12 overflow-hidden">
      <div className="max-w-full">
        {/* Header Section */}
        <div className="mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-nexora-teal font-bold tracking-[0.2em] text-sm uppercase block mb-6"
          >
            ABOUT US
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-gray-900 mb-16 tracking-tight"
          >
            About Us
          </motion.h2>

          <div className="flex gap-8 items-start max-w-4xl">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-1.5 h-14 bg-nexora-teal shrink-0 origin-top mt-1"
            />
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-8"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                Redefining Digital Excellence
              </h3>
              <p className="text-lg md:text-xl text-gray-500 leading-relaxed font-light">
                We are not just a code agency; we are curators of digital
                experiences that set industry standards for high-fidelity luxury
                technology and elite performance.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-20">
          {/* Card Visi */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="bg-white p-10 md:p-14 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="mb-8 text-nexora-teal">
              <Eye size={44} strokeWidth={1.5} />
            </div>
            <h4 className="text-4xl font-bold text-gray-900 mb-10">Visi</h4>
            <ul className="space-y-6">
              {visiPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-nexora-teal mt-2.5 shrink-0" />
                  <span className="text-gray-600 text-lg leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card Misi */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="bg-white p-10 md:p-14 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="mb-8 text-nexora-teal">
              <MessageSquareText size={44} strokeWidth={1.5} />
            </div>
            <h4 className="text-4xl font-bold text-gray-900 mb-10">Misi</h4>
            <ul className="space-y-6">
              {misiPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-nexora-teal mt-2.5 shrink-0" />
                  <span className="text-gray-600 text-lg leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
