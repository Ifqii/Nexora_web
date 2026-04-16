"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MonitorPlay, Menu, X } from "lucide-react";
import { Logo } from "@/components/atoms/logo";
import { cn } from "@/utils/cn";

const navItems = [
  { name: "Beranda", href: "#", isActive: true },
  { name: "Tentang Kami", href: "#" },
  { name: "Galeri", href: "#" },
  { name: "Divisi", href: "#" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-full mx-auto flex items-center justify-between bg-gray-100 shadow-teal-glow px-10 h-[70px] transition-all duration-300">
        {/* Logo */}
        <div className="shrink-0">
          <Logo className="text-gray-900" />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <LinkWithUnderline key={item.name} item={item} />
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6 text-gray-700">
          <button className="hover:text-gray-900 transition-colors">
            <MonitorPlay size={20} strokeWidth={2} />
          </button>
          <button className="hover:text-gray-900 transition-colors">
            <Search size={20} strokeWidth={2} />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 hover:text-gray-900 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 bg-white shadow-2xl rounded p-6 md:hidden z-40 border border-gray-100"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-lg font-medium px-4 py-2 rounded transition-colors",
                    item.isActive
                      ? "text-nexora-teal bg-teal-50"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="h-px bg-gray-100 my-2" />
              <div className="flex items-center gap-6 px-4">
                <MonitorPlay size={20} className="text-gray-600" />
                <Search size={20} className="text-gray-600" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const LinkWithUnderline = ({ item }: { item: (typeof navItems)[0] }) => {
  return (
    <div className="relative group">
      <a
        href={item.href}
        className={cn(
          "text-sm font-semibold transition-colors duration-300",
          item.isActive
            ? "text-[#0d9488]"
            : "text-gray-500 hover:text-gray-900",
        )}
      >
        {item.name}
      </a>
      {/* Animated Underline */}
      {item.isActive ? (
        <motion.div
          layoutId="navbar-underline"
          className="absolute -bottom-1 left-0 w-full h-[2px] bg-nexora-teal rounded"
        />
      ) : (
        <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gray-900 rounded transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-10" />
      )}
    </div>
  );
};
