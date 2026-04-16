"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MousePointer2,
  Code2,
  Infinity,
  Smartphone,
  Database,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

const divisions = [
  {
    title: "Desain UI/UX",
    label: "Desain UI/UX",
    description:
      "Menciptakan pengalaman digital emotif melalui riset pengguna yang ketat dan rekayasa antarmuka dengan fidelitas tinggi.",
    cta: "LIHAT PORTFOLIO",
    icon: MousePointer2,
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563de4c?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    title: "Pengembangan Frontend",
    label: "Pengembangan Frontend",
    description:
      "Membangun antarmuka web berkinerja tinggi dan responsif dengan framework modern. Kecepatan adalah prioritas kami.",
    cta: "PELAJARI LEBIH",
    icon: Code2,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    title: "DevOps",
    label: "DevOps",
    description:
      "Mengoptimalkan siklus hidup perangkat lunak melalui otomasi cloud dan pipa CI/CD yang kuat untuk skala enterprise.",
    cta: "OTOMASI CLOUD",
    icon: Infinity,
    image:
      "https://images.unsplash.com/photo-1667372333374-0d4458f323dd?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    title: "Mobile Apps",
    label: "Mobile Apps",
    description:
      "Merekayasa pengalaman native untuk iOS dan Android. Kami membuat aplikasi yang terasa tepat di setiap perangkat.",
    cta: "LIHAT SHOWCASE",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    title: "Backend Systems",
    label: "Backend Systems",
    description:
      "Membangun mesin yang kuat untuk mendukung platform global. Arsitektur skalabel dan integritas data adalah inti kami.",
    cta: "EKSPLORASI STACK",
    icon: Database,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800&h=600",
  },
];

export const DivisiKami = () => {
  return (
    <section className="relative w-full bg-[#f8f9fa] py-24 md:py-32 px-12 overflow-hidden">
      <div className="max-w-full">
        {/* Header content */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="text-nexora-teal font-bold tracking-[0.2em] text-xs uppercase block">
              VERTIKAL KEAHLIAN
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Divisi <span className="text-nexora-teal">Kami</span>
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              Di Nexora, kami beroperasi sebagai kolektif dari unit-unit khusus.
              Setiap divisi merupakan pusat keunggulan, yang berdedikasi untuk
              menguasai nuansa spesifik dari tumpukan digital modern.
            </p>
          </motion.div>
        </div>

        {/* Divisions List (Compact Zig-Zag) */}
        <div className="flex flex-col gap-6 md:gap-10">
          {divisions.map((division, index) => {
            const isEven = index % 2 === 0;
            const Icon = division.icon;

            return (
              <motion.div
                key={division.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } bg-white rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden group border border-gray-100/50 items-center gap-8 md:gap-12`}
              >
                {/* Image side */}
                <div className="w-full lg:w-[40%] aspect-16/10 lg:aspect-4/3 relative rounded-xl overflow-hidden shrink-0">
                  <Image
                    src={division.image}
                    alt={division.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-w-768px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
                </div>

                {/* Content side */}
                <div className="flex-1 space-y-5 px-2 md:px-4">
                  <div className="w-12 h-12 rounded-2xl bg-nexora-teal/10 flex items-center justify-center text-nexora-teal">
                    <Icon size={24} />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-nexora-teal transition-colors duration-300">
                      {division.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed text-lg font-light">
                      {division.description}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button className="flex items-center gap-2 text-xs font-bold tracking-widest text-nexora-teal group/btn">
                      <span className="relative">
                        {division.cta}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-nexora-teal transition-all duration-300 group-hover/btn:w-full" />
                      </span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover/btn:translate-x-1"
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
