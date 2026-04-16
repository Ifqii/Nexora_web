"use client";

import React from "react";
import { NavLink } from "@/components/atoms/nav-link";

const navItems = [
  { name: "Beranda", href: "#", isActive: true },
  { name: "Tentang Kami", href: "#" },
  { name: "Galeri", href: "#" },
  { name: "Divisi", href: "#" },
];

export const NavMenu = () => {
  return (
    <nav className="flex items-center gap-8">
      {navItems.map((item) => (
        <NavLink key={item.name} href={item.href} isActive={item.isActive}>
          {item.name}
        </NavLink>
      ))}
    </nav>
  );
};
