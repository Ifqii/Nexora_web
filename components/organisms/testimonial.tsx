"use client";

import React from "react";
import { motion } from "framer-motion";

export const Testimonial = () => {
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col items-center text-center">
          {/* Quote Mark */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <svg
              width="60"
              height="44"
              viewBox="0 0 60 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-nexora-teal"
            >
              <path
                d="M17.1429 0C26.5861 0 28.5714 8.79998 28.5714 15.4C28.5714 26.657 21.0857 32.2533 13.9714 38.3039C10.7429 41.0505 6.42857 44 2.14286 44C0 44 0 42.625 0 41.25C0 40.5843 0.385714 39.462 2.14286 38.3039C6.81429 35.2155 10.7429 30.2974 10.7429 23.1H0V0H17.1429ZM48.5714 0C58.0147 0 60 8.79998 60 15.4C60 26.657 52.5143 32.2533 45.4 38.3039C42.1714 41.0505 37.8571 44 33.5714 44C31.4286 44 31.4286 42.625 31.4286 41.25C31.4286 40.5843 31.8143 39.462 33.5714 38.3039C38.2429 35.2155 42.1714 30.2974 42.1714 23.1H31.4286V0H48.5714Z"
                fill="currentColor"
              />
            </svg>
          </motion.div>

          {/* Testimonial Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-[20px] md:text-[30px] font-normal text-black/80 leading-relaxed mb-10 max-w-4xl"
          >
            &ldquo;Nexora tidak memberikan fitur; mereka memberikan pandangan ke
            depan. Keputusan arsitektural mereka membantu kami berkembang
            melampaui ekspektasi kami sendiri sambil tetap menjaga UX yang
            murni.&rdquo;
          </motion.p>

          {/* Author Details */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h4 className="text-black font-bold text-lg mb-1">Marcus Thorne</h4>
            <p className="text-gray-500 text-xs md:text-sm font-semibold tracking-widest uppercase">
              CTO, LUMINANCE GLOBAL
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
