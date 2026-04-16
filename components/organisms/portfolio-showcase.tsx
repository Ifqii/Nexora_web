"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  gridClass: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "PORTO 1",
    title: "(PORTO 1)",
    image:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070",
    gridClass: "lg:col-span-2 lg:row-span-2 md:col-span-2",
  },
  {
    id: "PORTO 2",
    title: "(PORTO 2)",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: "PORTO 3",
    title: "(PORTO 3)",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: "PORTO 4",
    title: "(PORTO 4)",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070",
    gridClass: "lg:col-span-1 lg:row-span-1",
  },
  {
    id: "PORTO 5",
    title: "(PORTO 5)",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070",
    gridClass: "lg:col-span-2 lg:row-span-1 md:col-span-2",
  },
];

const partners = [
  "AEGIS CORP",
  "CYBERDYNE",
  "NAKAMURA DYNAMICS",
  "OCP",
  "VANDELAY",
  "WAYNE ENT.",
];

export const PortfolioShowcase = () => {
  return (
    <section className="bg-black py-16 md:py-20 overflow-hidden">
      <div className="container mx-auto px-8 max-w-full">
        {/* Header Section */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-nexora-teal" />
            <span className="text-nexora-teal text-xs md:text-sm font-semibold tracking-widest uppercase">
              Portfolio Showcase
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
            Divisional Artifacts.
          </h2>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 auto-rows-[220px] md:auto-rows-[260px]">
          {portfolioItems.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>

        {/* Partners Section */}
        <div className="mt-32">
          <div className="w-full h-px bg-white/10 mb-12" />
          <div className="flex flex-col items-center gap-8">
            <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase">
              Trusted Strategic Partners
            </span>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 md:gap-x-20">
              {partners.map((partner) => (
                <span
                  key={partner}
                  className="text-gray-400 text-sm md:text-base font-medium transition-colors hover:text-white"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PortfolioCard = ({ item }: { item: PortfolioItem }) => {
  return (
    <motion.div
      className={`group relative overflow-hidden rounded ${item.gridClass}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-6 w-full flex flex-col items-start gap-3">
        <h3 className="text-white text-xl font-semibold tracking-wide">
          {item.title}
        </h3>
        <motion.div
          className="text-nexora-teal"
          initial={{ x: 0, y: 0 }}
          whileHover={{ x: 5, y: -5 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <ArrowUpRight className="w-5 h-5" />
        </motion.div>
      </div>
    </motion.div>
  );
};
