"use client";

import React from "react";
import Link from "next/link";
import { Globe, Share2, Monitor } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-[#f8f9fa] py-10 md:py-14 text-black">
      <div className="container mx-auto px-8 max-w-full">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 md:gap-0">
          
          {/* Left Section: Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tight mb-2">nexora</h2>
            <p className="text-[10px] md:text-xs text-gray-500 font-medium tracking-widest uppercase max-w-[300px] leading-relaxed">
              © 2024 NEXORA. MINIMALISME KROMA TINGGI UNTUK IT KELAS ATAS.
            </p>
          </div>

          {/* Right Section: Links & Icons */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-20">
            
            {/* Links Columns */}
            <div className="grid grid-cols-2 gap-x-12 md:gap-x-20 text-center md:text-left">
              {/* Column 1 */}
              <div className="flex flex-col gap-4">
                <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">
                  NAVIGASI
                </span>
                <nav className="flex flex-col gap-2">
                  <Link 
                    href="/kebijakan-privasi" 
                    className="text-xs font-semibold text-gray-600 hover:text-black transition-colors uppercase tracking-wider"
                  >
                    Kebijakan Privasi
                  </Link>
                  <Link 
                    href="/syarat-ketentuan" 
                    className="text-xs font-semibold text-gray-600 hover:text-black transition-colors uppercase tracking-wider"
                  >
                    Syarat & Ketentuan
                  </Link>
                </nav>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-4">
                <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">
                  PERUSAHAAN
                </span>
                <nav className="flex flex-col gap-2">
                  <Link 
                    href="/hukum" 
                    className="text-xs font-semibold text-gray-600 hover:text-black transition-colors uppercase tracking-wider"
                  >
                    Pemberitahuan Hukum
                  </Link>
                  <Link 
                    href="/karir" 
                    className="text-xs font-semibold text-gray-600 hover:text-black transition-colors uppercase tracking-wider"
                  >
                    Karir
                  </Link>
                </nav>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-6 text-gray-400">
              <Link href="#" className="hover:text-nexora-teal transition-colors duration-300">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-nexora-teal transition-colors duration-300">
                <Share2 className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-nexora-teal transition-colors duration-300">
                <Monitor className="w-5 h-5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};
